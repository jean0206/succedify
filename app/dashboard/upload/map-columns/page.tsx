import { ColumnMapper } from "@/components/upload/column-mapper"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Info } from "lucide-react"

export default function MapColumnsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Map Columns</h1>
        <p className="text-muted-foreground mt-2">Match your file columns to the expected fields</p>
      </div>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Map your CSV columns to the standard fields. Required fields are marked with an asterisk (*). You can skip
          optional fields if they're not in your data.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>Column Mapping</CardTitle>
          <CardDescription>Select which column from your file corresponds to each field</CardDescription>
        </CardHeader>
        <CardContent>
          <ColumnMapper />
        </CardContent>
      </Card>
    </div>
  )
}
