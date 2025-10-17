import { SignupForm } from "@/components/auth/signup-form"
import Link from "next/link"
import { Users } from "lucide-react"

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <Link href="/" className="flex items-center gap-2 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Users className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="font-sans text-2xl font-bold">TalentMatch AI</span>
          </Link>
          <h1 className="text-3xl font-bold text-center mb-2">Create an account</h1>
          <p className="text-muted-foreground text-center">Start your 14-day free trial today</p>
        </div>
        <SignupForm />
        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:underline font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
