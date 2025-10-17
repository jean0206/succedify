import { type NextRequest, NextResponse } from "next/server"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import Papa from 'papaparse';
import * as XLSX from "xlsx";

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const supabase = await getSupabaseServerClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Determine file type by extension
    const fileName = file.name || ''
    const fileExtension = fileName.split('.').pop()?.toLowerCase()

    let headers: string[] = []
    let rows: Record<string, string>[] = []
    let totalRows = 0

    if (fileExtension === 'csv' || file.type === "text/csv") {
      // Handle CSV
      const buffer = await file.arrayBuffer()
      const content = Buffer.from(buffer).toString("utf-8")

      const lines = content.split("\n").filter((line) => line.trim())
      if (lines.length < 2) {
        return NextResponse.json({ error: "File must contain at least a header row and one data row" }, { status: 400 })
      }

      headers = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""))

      lines.slice(1).forEach((line) => {
        const parsed = Papa.parse(line, { delimiter: ",", quoteChar: '"', skipEmptyLines: true })
        if (parsed.data.length > 0) {
          const values = parsed.data[0] as string[]
          const row: Record<string, string> = {}
          headers.forEach((header, index) => {
            row[header] = values[index] || ""
          })
          rows.push(row)
        }
      })
      totalRows = rows.length
    } else if (
      fileExtension === "xls" ||
      fileExtension === "xlsx" ||
      file.type ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
      file.type === "application/vnd.ms-excel"
    ) {
      // Handle Excel
      const buffer = await file.arrayBuffer()
      const data = new Uint8Array(buffer)
      const workbook = XLSX.read(data, { type: "array" })
      // get the first worksheet
      const firstSheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[firstSheetName]
      // Parse to JSON
      const jsonData: Record<string, any>[] = XLSX.utils.sheet_to_json(worksheet, { defval: "" })

      if (!jsonData.length) {
        return NextResponse.json({ error: "File must contain at least a header row and one data row" }, { status: 400 })
      }
      // Extract headers from first row keys
      headers = Object.keys(jsonData[0])
      rows = jsonData.map((row) => {
        // Make sure all keys-string
        const out: Record<string, string> = {}
        headers.forEach((header) => {
          out[header] = typeof row[header] === "undefined" || row[header] === null ? "" : String(row[header])
        })
        return out
      })
      totalRows = rows.length
    } else {
      return NextResponse.json({ error: "Unsupported file type. Please upload a CSV or Excel file." }, { status: 400 })
    }

    return NextResponse.json({
      headers,
      rows: rows.slice(0, 100),
      totalRows: totalRows,
      fileName: file.name,
    })
  } catch (error) {
    console.error("[v0] Upload error:", error)
    return NextResponse.json({ error: "Failed to process file" }, { status: 500 })
  }
}
