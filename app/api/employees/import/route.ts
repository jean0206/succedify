import { type NextRequest, NextResponse } from "next/server"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.NEXT_OPEN_AI_KEY });
export async function POST(request: NextRequest) {
  try {
    const supabase = await getSupabaseServerClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { employees } = await request.json()
    console.log(employees)
    if (!employees || !Array.isArray(employees)) {
      return NextResponse.json({ error: "Invalid data format" }, { status: 400 })
    }

    const employeesWithUserId = employees.map((emp: any) => ({...emp, user_id: user.id}));
    const employeesWithEmbeddings = await Promise.all(
      employeesWithUserId.map(async (employee) => {
        const embedding = await generateEmbedding(employee);

        let technicalEmbedding = null;
        if (employee.technical_skills && employee.technical_skills.trim() !== "") {
          technicalEmbedding = await generateGeneralEmbedding(employee.technical_skills);
        }

        let softEmbedding = null;
        if (employee.soft_skills && employee.soft_skills.trim() !== "") {
          softEmbedding = await generateGeneralEmbedding(employee.soft_skills);
        }

        let seniorityEmbedding = null;
        if (employee.seniority && employee.seniority.trim() !== "") {
          seniorityEmbedding = await generateSeniorityEmbedding(employee.seniority);
        }

        let educationEmbedding = null;
        const educationCerts = `${employee.education ?? ""} ${employee.certifications ?? ""}`.trim();
        if (educationCerts !== "") {
          educationEmbedding = await generateGeneralEmbedding(educationCerts);
        }
        return { ...employee, embedding,embedding_technical:technicalEmbedding,embedding_soft:softEmbedding,embedding_education:educationEmbedding,seniority_inferred:seniorityEmbedding };
      })
    );

    const {error} = await supabase.from('employees').insert(employeesWithEmbeddings);

    if(error){
      throw error;
    }
    // In a real implementation, you would:
    // 1. Store employees in the database
    // 2. Generate embeddings for each employee using OpenAI
    // 3. Store embeddings in pgvector for similarity search

    // For now, we'll simulate success
    console.log("[v0] Importing employees:", employees.length)

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 2000))

    return NextResponse.json({
      success: true,
      count: employees.length,
      message: `Successfully imported ${employees.length} employees`,
    })
  } catch (error) {
    console.error("[v0] Import error:", error)
    return NextResponse.json({ error: "Failed to import employees" }, { status: 500 })
  }
}

async function generateEmbedding(employee:any) {

  const text = `
  Role: ${employee.role_current}.
  Department: ${employee.department}.
  Technical skills: ${employee.technical_skills}.
  Soft skills: ${employee.soft_skills}.
  Experience: ${employee.experience}.
  Education: ${employee.education}.
  Certifications: ${employee.certifications}.
  `;

  const embeddingResponse = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text
  });

  const [{ embedding }] = embeddingResponse.data;

  return embedding;
}

async function generateGeneralEmbedding(textToEmbed:string) {

  const text = `
  ${textToEmbed}
  `;

  const embeddingResponse = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text
  });

  const [{ embedding }] = embeddingResponse.data;

  return embedding;
}


async function generateSeniorityEmbedding(textToEmbed:string) {

  const prompt = `
  Analiza este perfil y devuelve solo una palabra: Intern, Junior, Mid, Senior, Lead, o Manager.
  ${textToEmbed}
  `;
  // Supone que hay un cliente OpenAI ya inicializado como 'openai'
  const gptResponse = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: "Devuelve solo una palabra: Intern, Junior, Mid, Senior, Lead, o Manager, según el análisis del perfil. Si no es posible determinar, responde solamente con un string vacío ('')." },
      { role: "user", content: prompt }
    ],
    max_tokens: 10,
    temperature: 0
  });

  const text = gptResponse.choices[0]?.message?.content?.trim() || "";

  const validOptions = ["Intern", "Junior", "Mid", "Senior", "Lead", "Manager"];
  if (validOptions.includes(text)) {
    return text;
  } else {
    return "";
  }
}

