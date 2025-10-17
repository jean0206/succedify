"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Mail, CheckCircle2, Sparkles } from "lucide-react"
import Link from "next/link"

interface WaitlistModalProps {
  isOpen: boolean
  onClose: () => void
}

export function WaitlistModal({ isOpen, onClose }: WaitlistModalProps) {
  const [email, setEmail] = useState("")
  const [acceptPrivacy, setAcceptPrivacy] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !acceptPrivacy) return

    setIsSubmitting(true)
    try {
      setErrorMessage(null)
      // Call backend to trigger Resend welcome email
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      })

      if (!res.ok) {
        let apiError = "Failed to register to waitlist"
        try {
          const body = await res.json()
          if (body?.error) apiError = body.error
        } catch (_) {
          // ignore json parse error
        }
        throw new Error(apiError)
      }

      setIsSubmitted(true)
    } catch (error) {
      console.error("Error joining waitlist:", error)
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again."
      setErrorMessage(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    if (!isSubmitting) {
      setEmail("")
      setAcceptPrivacy(false)
      setIsSubmitted(false)
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-600">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <DialogTitle className="text-2xl font-bold">
            {isSubmitted ? "Welcome to the Future!" : "Join the Waitlist"}
          </DialogTitle>
          <DialogDescription className="text-base">
            {isSubmitted 
              ? "You're now part of our exclusive early access program. We'll notify you as soon as Succedify launches!"
              : "Be the first to experience AI-powered talent matching. Get early access and exclusive updates."
            }
          </DialogDescription>
        </DialogHeader>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="text-center"
                required
                disabled={isSubmitting}
              />
            </div>
            {errorMessage && (
              <div className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
                {errorMessage}
              </div>
            )}
            <div className="flex items-start space-x-2">
              <Checkbox
                id="privacy-policy"
                checked={acceptPrivacy}
                onCheckedChange={(checked) => setAcceptPrivacy(checked as boolean)}
                disabled={isSubmitting}
                className="mt-1"
              />
              <label
                htmlFor="privacy-policy"
                className="text-sm text-muted-foreground leading-relaxed cursor-pointer"
              >
                I agree to the{" "}
                <Link 
                  href="/privacy" 
                  className="text-primary hover:underline font-medium"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Privacy Policy
                </Link>{" "}
                and consent to receive updates about Succedify's launch and early access opportunities.
              </label>
            </div>
            <Button 
              type="submit" 
              className="w-full" 
              disabled={isSubmitting || !email || !acceptPrivacy}
            >
              <Mail className="mr-2 h-4 w-4" />
              {isSubmitting ? "Joining Waitlist..." : "Join Waitlist"}
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              No spam, just updates about our launch and exclusive early access.
            </p>
          </form>
        ) : (
          <div className="text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/20">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-green-600">You're In!</h3>
              <p className="text-sm text-muted-foreground">
                We'll send you updates about Succedify's launch and early access opportunities.
              </p>
            </div>
            <Button onClick={handleClose} variant="outline" className="w-full">
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
