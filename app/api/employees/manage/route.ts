import { type NextRequest, NextResponse } from "next/server"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import OpenAI from "openai"

const openai = new OpenAI({ apiKey: process.env.NEXT_OPEN_AI_KEY })

type CreateEmployeePayload = {
  name: string
  role_current: string
  department: string
  technical_skills: string
  soft_skills?: string | null
  experience_years?: number | null
  performance_score?: number | null
  education?: string | null
  experience_laboral?: string | null
  certifications?: string | null
  location?: string | null
  seniority?: string | null
}

type UpdateEmployeePayload = Partial<CreateEmployeePayload> & { id: string }

type DeleteEmployeePayload = { id: string }

export async function POST(request: NextRequest) {
  try {
    const supabase = await getSupabaseServerClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = (await request.json()) as { employee: CreateEmployeePayload }
    const employee = body?.employee

    // Basic validation according to schema
    if (!employee) {
      return NextResponse.json({ error: "Missing employee payload" }, { status: 400 })
    }
    const { name, role_current, department, technical_skills } = employee
    if (!name?.trim() || !role_current?.trim() || !department?.trim() || !technical_skills?.trim()) {
      return NextResponse.json({ error: "name, role_current, department, technical_skills are required" }, { status: 400 })
    }

    // Prepare record with user_id
    const employeeWithUser = { ...employee, user_id: user.id }

    // Build embeddings (follow import route logic)
    const embedding = await generateEmbedding(employeeWithUser)

    let technicalEmbedding: number[] | null = null
    if (employee.technical_skills && employee.technical_skills.trim() !== "") {
      technicalEmbedding = await generateGeneralEmbedding(employee.technical_skills)
    }

    let softEmbedding: number[] | null = null
    if (employee.soft_skills && employee.soft_skills.trim() !== "") {
      softEmbedding = await generateGeneralEmbedding(employee.soft_skills)
    }

    let seniorityEmbedding: string | null = null
    if (employee.seniority && employee.seniority.trim() !== "") {
      seniorityEmbedding = await generateSeniorityEmbedding(employee.seniority)
    }

    let educationEmbedding: number[] | null = null
    const educationCerts = `${employee.education ?? ""} ${employee.certifications ?? ""}`.trim()
    if (educationCerts !== "") {
      educationEmbedding = await generateGeneralEmbedding(educationCerts)
    }

    const insertPayload = {
      ...employeeWithUser,
      embedding,
      embedding_technical: technicalEmbedding,
      embedding_soft: softEmbedding,
      embedding_education: educationEmbedding,
      seniority_inferred: seniorityEmbedding,
    }

    const { data, error } = await supabase.from("employees").insert(insertPayload).select("*").single()
    if (error) {
      throw error
    }

    return NextResponse.json({ employee: data })
  } catch (error) {
    console.error("Error in POST /api/employees/manage:", error)
    return NextResponse.json({ error: "Failed to create employee" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const supabase = await getSupabaseServerClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = (await request.json()) as { employee: UpdateEmployeePayload }
    const employee = body?.employee

    if (!employee?.id) {
      return NextResponse.json({ error: "Missing employee id" }, { status: 400 })
    }

    // Fetch current to know if embeddings must be regenerated
    const { data: current, error: fetchErr } = await supabase
      .from("employees")
      .select("*")
      .eq("id", employee.id)
      .eq("user_id", user.id)
      .single()
    if (fetchErr || !current) {
      return NextResponse.json({ error: "Employee not found" }, { status: 404 })
    }

    // Decide which embeddings to recalc
    const willAffectBase =
      employee.role_current !== undefined ||
      employee.department !== undefined ||
      employee.technical_skills !== undefined ||
      employee.soft_skills !== undefined ||
      employee.experience_laboral !== undefined ||
      employee.education !== undefined ||
      employee.certifications !== undefined

    const nextRecord = { ...current, ...employee }

    let embedding = current.embedding
    if (willAffectBase) {
      embedding = await generateEmbedding(nextRecord)
    }

    let embedding_technical = current.embedding_technical
    if (employee.technical_skills !== undefined) {
      embedding_technical = employee.technical_skills?.trim()
        ? await generateGeneralEmbedding(employee.technical_skills)
        : null
    }

    let embedding_soft = current.embedding_soft
    if (employee.soft_skills !== undefined) {
      embedding_soft = employee.soft_skills?.trim()
        ? await generateGeneralEmbedding(employee.soft_skills)
        : null
    }

    let embedding_education = current.embedding_education
    if (employee.education !== undefined || employee.certifications !== undefined) {
      const educationCerts = `${nextRecord.education ?? ""} ${nextRecord.certifications ?? ""}`.trim()
      embedding_education = educationCerts ? await generateGeneralEmbedding(educationCerts) : null
    }

    let seniority_inferred = current.seniority_inferred
    if (employee.seniority !== undefined) {
      seniority_inferred = employee.seniority?.trim() ? await generateSeniorityEmbedding(employee.seniority) : null
    }

    const updatePayload = {
      ...employee,
      embedding,
      embedding_technical,
      embedding_soft,
      embedding_education,
      seniority_inferred,
    }

    const { data: updated, error: updErr } = await supabase
      .from("employees")
      .update(updatePayload)
      .eq("id", employee.id)
      .eq("user_id", user.id)
      .select("*")
      .single()
    if (updErr) throw updErr

    return NextResponse.json({ employee: updated })
  } catch (error) {
    console.error("Error in PUT /api/employees/manage:", error)
    return NextResponse.json({ error: "Failed to update employee" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const supabase = await getSupabaseServerClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = (await request.json()) as DeleteEmployeePayload
    const id = body?.id
    if (!id) {
      return NextResponse.json({ error: "Missing employee id" }, { status: 400 })
    }

    const { error } = await supabase.from("employees").delete().eq("id", id).eq("user_id", user.id)
    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error in DELETE /api/employees/manage:", error)
    return NextResponse.json({ error: "Failed to delete employee" }, { status: 500 })
  }
}

async function generateEmbedding(employee: any) {
  const text = `
  Role: ${employee.role_current}.
  Department: ${employee.department}.
  Technical skills: ${employee.technical_skills}.
  Soft skills: ${employee.soft_skills}.
  Experience: ${employee.experience_laboral ?? employee.experience ?? ""}.
  Education: ${employee.education}.
  Certifications: ${employee.certifications}.
  `

  const embeddingResponse = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  })

  const [{ embedding }] = embeddingResponse.data
  return embedding
}

async function generateGeneralEmbedding(textToEmbed: string) {
  const text = `${textToEmbed}`
  const embeddingResponse = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  })
  const [{ embedding }] = embeddingResponse.data
  return embedding
}

async function generateSeniorityEmbedding(textToEmbed: string) {
  const prompt = `
  Analiza este perfil y devuelve solo una palabra: Intern, Junior, Mid, Senior, Lead, o Manager.
  ${textToEmbed}
  `
  const gptResponse = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content:
          "Devuelve solo una palabra: Intern, Junior, Mid, Senior, Lead, o Manager, según el análisis del perfil. Si no es posible determinar, responde solamente con un string vacío ('').",
      },
      { role: "user", content: prompt },
    ],
    max_tokens: 10,
    temperature: 0,
  })

  const text = gptResponse.choices[0]?.message?.content?.trim() || ""
  const validOptions = ["Intern", "Junior", "Mid", "Senior", "Lead", "Manager"]
  if (validOptions.includes(text)) {
    return text
  } else {
    return ""
  }
}
