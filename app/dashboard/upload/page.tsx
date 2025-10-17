import { UploadForm } from "@/components/upload/upload-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Info } from "lucide-react"

export default function UploadPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Upload Employee Data</h1>
        <p className="text-muted-foreground mt-2">Upload your employee database in CSV or Excel format</p>
      </div>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Your file should include columns like: Name, Email, Position, Department, Skills, Experience, Education, etc.
          Don't worry if your columns are named differently - you'll be able to map them in the next step.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>Upload File</CardTitle>
          <CardDescription>Select a CSV or Excel file containing your employee data</CardDescription>
        </CardHeader>
        <CardContent>
          <UploadForm />
        </CardContent>
      </Card>
    </div>
  )
}
