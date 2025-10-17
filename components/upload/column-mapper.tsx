"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, CheckCircle2, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface UploadedData {
  headers: string[]
  rows: Record<string, string>[]
  totalRows: number
  fileName: string
}

const REQUIRED_FIELDS = [
  { key: "name", label: "Full Name", required: true },
  { key: "role_current", label: "Current Role", required: true },
  { key: "department", label: "Department", required: true },
  { key: "technical_skills", label: "Technical Skills", required: true },
  { key: "soft_skills", label: "Soft Skills", required: false },
  { key: "experience_years", label: "Years of Experience (Number)", required: false },
  { key: "performance_score", label: "Performance Score (Number)", required: false },
  { key: "education", label: "Education", required: false },
  { key: "experience_laboral", label: "Experience (Desciption)", required: false },
  { key: "certifications", label: "Certifications", required: false },
  { key: "location", label: "Location", required: false },
  { key: "seniority", label: "Seniority (Description)", required: false },
]

export function ColumnMapper() {
  const router = useRouter()
  const [uploadedData, setUploadedData] = useState<UploadedData | null>(null)
  const [mapping, setMapping] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const data = sessionStorage.getItem("uploadedData")
    if (!data) {
      router.push("/dashboard/upload")
      return
    }

    const parsed = JSON.parse(data) as UploadedData
    setUploadedData(parsed)

    // Auto-map columns with similar names
    const autoMapping: Record<string, string> = {}
    REQUIRED_FIELDS.forEach((field) => {
      const matchingHeader = parsed.headers.find(
        (h) => h.toLowerCase() === field.key.toLowerCase() || h.toLowerCase().includes(field.key.toLowerCase()),
      )
      if (matchingHeader) {
        autoMapping[field.key] = matchingHeader
      }
    })
    setMapping(autoMapping)
  }, [router])

  const handleMappingChange = (fieldKey: string, columnName: string) => {
    setMapping((prev) => ({
      ...prev,
      [fieldKey]: columnName,
    }))
  }

  const handleSave = async () => {
    setError(null)

    // Validate required fields
    const missingRequired = REQUIRED_FIELDS.filter((field) => field.required && !mapping[field.key])
    if (missingRequired.length > 0) {
      setError(`Please map the following required fields: ${missingRequired.map((f) => f.label).join(", ")}`)
      return
    }

    

    setSaving(true)

    try {
      // Transform data according to mapping
      // const transformedRows = uploadedData!.rows.map((row) => {
      //   const transformed: Record<string, string> = {}
      //   Object.entries(mapping).forEach(([fieldKey, columnName]) => {
      //     transformed[fieldKey] = row[columnName] || ""
      //   })
      //   return transformed
      // })
      // Validate data format for each row
      const validatedRows = uploadedData!.rows.map((row, rowIndex) => {
        const validated: Record<string, string | number | null> = {}
        Object.entries(mapping).forEach(([fieldKey, columnName]) => {
          const value = row[columnName] || ""
          switch (fieldKey) {
        case "experience_years":
        case "performance_score":
          // Ensure numeric fields are valid numbers
          const numericValue = parseFloat(value)
          if (isNaN(numericValue)) {
            throw new Error(`Row ${rowIndex + 1}: "${fieldKey}" must be a valid number.`)
          }
          validated[fieldKey] = numericValue
          break
        case "name":
        case "role_current":
        case "department":
        case "technical_skills":
          // Ensure required text fields are not empty
          if (!value.trim()) {
            throw new Error(`Row ${rowIndex + 1}: "${fieldKey}" is required and cannot be empty.`)
          }
          validated[fieldKey] = value
          break
        default:
          // Optional fields can be empty
          validated[fieldKey] = value || null
          }
        })
        return validated
      })

      console.log(validatedRows)

  

      const response = await fetch("/api/employees/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employees: validatedRows,
          mapping,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to import employees")
      }

      // Clear session storage
      sessionStorage.removeItem("uploadedData")


     router.push("/dashboard/employees")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
      setSaving(false)
    }
  }

  if (!uploadedData) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-muted/50 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">File: {uploadedData.fileName}</p>
            <p className="text-xs text-muted-foreground">
              {uploadedData.totalRows} rows • {uploadedData.headers.length} columns
            </p>
          </div>
          <CheckCircle2 className="h-5 w-5 text-green-600" />
        </div>
      </div>

      <div className="space-y-4">
        {REQUIRED_FIELDS.map((field) => (
          <div key={field.key} className="space-y-2">
            <Label htmlFor={field.key}>
              {field.label}
              {field.required && (
                <Badge variant="destructive" className="ml-2 text-xs">
                  Required
                </Badge>
              )}
            </Label>
            <Select value={mapping[field.key] || ""} onValueChange={(value) => handleMappingChange(field.key, value)}>
              <SelectTrigger id={field.key}>
                <SelectValue placeholder="Select a column" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="__skip__">Skip this field</SelectItem>
                {uploadedData.headers.map((header) => (
                  <SelectItem key={header} value={header}>
                    {header}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {mapping[field.key] && mapping[field.key] !== "__skip__" && (
              <p className="text-xs text-muted-foreground">
                Preview: {uploadedData.rows[0]?.[mapping[field.key]] || "(empty)"}
              </p>
            )}
          </div>
        ))}
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="flex gap-3">
        <Button variant="outline" onClick={() => router.push("/dashboard/upload")} disabled={saving}>
          Back
        </Button>
        <Button onClick={handleSave} disabled={saving} className="flex-1">
          {saving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Importing...
            </>
          ) : (
            <>
              Import Employees <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
