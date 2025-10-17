import { FindReplacementForm } from "@/components/find/find-replacement-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Info } from "lucide-react"

export default function FindReplacementPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Find Replacement</h1>
        <p className="text-muted-foreground mt-2">Use AI to find the best internal candidate for any position</p>
      </div>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          <span style={{ whiteSpace: "pre-line" }}>
            Adjust the weights below to indicate which factors you want to prioritize in the candidate search.
            <br />
            • Technical Weight: Emphasize technical skills and expertise.
            <br />
            • Soft Skills Weight: Prioritize interpersonal or leadership abilities.
            <br />
            • Education Weight: Place more value on academic background.
            <br />
            • Experience Weight: Consider years and type of relevant experience.
            <br />
            • Performance Weight: Give greater importance to historical job performance.
            <br />
            Fine-tune these sliders to help the AI recommend the best internal candidates for your position.
          </span>
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>Position Details</CardTitle>
          <CardDescription>Describe the position you're looking to fill</CardDescription>
        </CardHeader>
        <CardContent>
          <FindReplacementForm />
        </CardContent>
      </Card>
    </div>
  )
}
