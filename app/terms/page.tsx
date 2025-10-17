import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, ArrowLeft } from "lucide-react"

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto max-w-6xl flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Users className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-sans text-xl font-bold">Succedify</span>
          </Link>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-500/25 to-cyan-400/25 blur-3xl" />
        </div>
        <div className="container mx-auto max-w-4xl relative py-16 md:py-24">
          <div className="text-center mb-12">
            <h1 className="font-sans text-4xl font-bold tracking-tight sm:text-5xl mb-4">Terms of Service</h1>
            <p className="text-lg text-muted-foreground">Last updated: October 16, 2025</p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="container mx-auto max-w-4xl pb-20">
        <Card>
          <CardContent className="p-8 md:p-12 space-y-8">
            {/* Introduction */}
            <div>
              <p className="text-muted-foreground leading-relaxed">
                Welcome to Succedify. These Terms of Service ("Terms") govern your access to and use of the Succedify
                platform ("we", "our", or "the Platform"). By accessing or using Succedify, you ("Client", "User", or
                "Company") agree to these Terms. If you do not agree with any of these Terms, you must not use the
                Platform.
              </p>
            </div>

            {/* 1. Service Description */}
            <div>
              <h2 className="text-2xl font-bold mb-4">1. Service Description</h2>
              <p className="text-muted-foreground leading-relaxed">
                Succedify is a SaaS platform powered by artificial intelligence that enables organizations to identify
                potential internal successors and talent matches based on employee skills, experience, education, and
                performance. The service is offered entirely online and may include analytics features, data
                visualization, and automated recommendations.
              </p>
            </div>

            {/* 2. Eligibility */}
            <div>
              <h2 className="text-2xl font-bold mb-4">2. Eligibility</h2>
              <p className="text-muted-foreground leading-relaxed">
                Use of the Platform is limited to individuals over 18 years of age acting on behalf of a company or
                organization. By registering, you warrant that you have the authority to accept these Terms on behalf of
                your entity.
              </p>
            </div>

            {/* 3. User Accounts */}
            <div>
              <h2 className="text-2xl font-bold mb-4">3. User Accounts</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To use Succedify, you must create an account by providing truthful, complete, and up-to-date
                information.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    You are responsible for maintaining the confidentiality of your credentials and all activities
                    performed under your account.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Succedify may suspend or cancel accounts that violate these Terms or pose security risks.</span>
                </li>
              </ul>
            </div>

            {/* 4. Permitted Use */}
            <div>
              <h2 className="text-2xl font-bold mb-4">4. Permitted Use</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You agree to use the Platform solely for legitimate purposes and in accordance with these Terms. The
                following is strictly prohibited:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Manipulating or interfering with the security or operation of the system.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Using algorithm results for discriminatory, illegal, or purposes contrary to labor laws.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Reproducing, distributing, or creating derivatives of the software without authorization.</span>
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Succedify reserves the right to suspend access in the event of any improper use.
              </p>
            </div>

            {/* 5. Intellectual Property */}
            <div>
              <h2 className="text-2xl font-bold mb-4">5. Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                All content, software, algorithms, text, logos, interface, and design are the exclusive property of
                Succedify Inc. or its licensors. The user retains ownership of the data uploaded to the platform.
                Succedify does not claim ownership over such information, but does have a limited license to process it
                for the sole purpose of providing the contracted services.
              </p>
            </div>

            {/* 6. Plans, Payments and Credits */}
            <div>
              <h2 className="text-2xl font-bold mb-4">6. Plans, Payments and Credits (via Dodo Payments)</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">6.1 Payment Processing</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    All payments made within Succedify are processed securely through Dodo Payments, our external
                    payment service provider. Succedify does not store or have access to your complete card or payment
                    method data. Dodo Payments complies with PCI-DSS security standards and applicable financial
                    regulations in Colombia and other countries of operation.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">6.2 Plan Types</h3>
                  <p className="text-muted-foreground leading-relaxed mb-3">Succedify offers:</p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>
                        <strong>Free Plan:</strong> Limited access to essential features.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>
                        <strong>Premium Plans:</strong> Full access through monthly or annual subscription.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>
                        <strong>Prepaid Credits:</strong> For additional uses, such as extended analysis or advanced
                        employee processing.
                      </span>
                    </li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mt-3">
                    Updated pricing and feature details are published at{" "}
                    <Link href="/pricing" className="text-blue-600 hover:underline">
                      https://succedify.com/pricing
                    </Link>
                    .
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">6.3 Billing and Renewal</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    By subscribing, you authorize Dodo Payments to make recurring charges according to the selected
                    frequency (monthly, quarterly, or annual). Renewal will be automatic unless canceled prior to the
                    end of the current period. Amounts will be billed in the currency available in your country,
                    applying exchange rates determined by Dodo Payments.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">6.4 Subscription Cancellation</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    You may cancel your subscription or stop automatic renewal at any time from your account or by
                    writing to{" "}
                    <a href="mailto:billing@succedify.com" className="text-blue-600 hover:underline">
                      billing@succedify.com
                    </a>
                    . Cancellation will be effective at the end of the current billing cycle. No partial refunds will be
                    made for unused time, unless required by law.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">6.5 Refunds and Disputes</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    If you detect an incorrect charge, you may request a review within 7 days following the transaction.
                    Succedify will evaluate the case and may issue partial or full refunds as appropriate. For payments
                    made with Dodo Payments, refund processing will be carried out directly by said provider in
                    accordance with their policies.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">6.6 Taxes</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Displayed prices may not include local taxes (VAT, withholdings, or others). Dodo Payments will
                    automatically calculate and apply such charges at the time of payment.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">6.7 Credits and Additional Use</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Credits purchased within the platform have a validity of 12 months from the date of purchase.
                    Credits are non-refundable and non-transferable.
                  </p>
                </div>
              </div>
            </div>

            {/* 7. Privacy */}
            <div>
              <h2 className="text-2xl font-bold mb-4">7. Privacy</h2>
              <p className="text-muted-foreground leading-relaxed">
                Use of Succedify is governed by our{" "}
                <Link href="/privacy" className="text-blue-600 hover:underline">
                  Privacy Policy
                </Link>
                , which describes how we collect, process, and protect your information. By using the platform, you
                accept the practices described in said policy.
              </p>
            </div>

            {/* 8. Security */}
            <div>
              <h2 className="text-2xl font-bold mb-4">8. Security</h2>
              <p className="text-muted-foreground leading-relaxed">
                Succedify adopts reasonable measures to protect your information, including the use of secure
                connections (HTTPS), access control, and activity logging. However, no system is completely secure, and
                you acknowledge that you transmit data at your own risk.
              </p>
            </div>

            {/* 9. Limitation of Liability */}
            <div>
              <h2 className="text-2xl font-bold mb-4">9. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Succedify is offered "as is" and "as available". We do not guarantee that the Platform will be free of
                errors or interruptions. Under no circumstances shall Succedify or its affiliates be liable for
                indirect, incidental, or consequential damages arising from the use of the service. Total liability, in
                any circumstance, shall not exceed the amount actually paid for the service during the last three
                months.
              </p>
            </div>

            {/* 10. Suspension or Termination */}
            <div>
              <h2 className="text-2xl font-bold mb-4">10. Suspension or Termination</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Succedify may suspend or cancel your account if it detects:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Breach of these Terms,</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Fraudulent activities, or</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Risks to the security of the system or other users.</span>
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                The user may close their account at any time by contacting{" "}
                <a href="mailto:soporte@succedify.com" className="text-blue-600 hover:underline">
                  soporte@succedify.com
                </a>
                . Upon termination, all data will be deleted as established in the Privacy Policy.
              </p>
            </div>

            {/* 11. Modifications to the Terms */}
            <div>
              <h2 className="text-2xl font-bold mb-4">11. Modifications to the Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update these Terms occasionally. We will notify you via email or notice on the platform at least
                7 days before they take effect. Continued use of the service implies acceptance of the modifications.
              </p>
            </div>

            {/* 13. Contact */}
            <div>
              <h2 className="text-2xl font-bold mb-4">13. Contact</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                For questions about these Terms, you can contact us at:
              </p>
              <div className="bg-muted/50 p-6 rounded-lg space-y-2">
                <p className="text-foreground">
                  <strong>Email:</strong>{" "}
                  <a href="mailto:soporte@succedify.com" className="text-blue-600 hover:underline">
                    soporte@succedify.com
                  </a>
                </p>
                <p className="text-foreground">
                  <strong>Billing:</strong>{" "}
                  <a href="mailto:billing@succedify.com" className="text-blue-600 hover:underline">
                    billing@succedify.com
                  </a>
                </p>
                <p className="text-foreground">
                  <strong>Address:</strong> Succedify S.A.S., Medellín, Colombia
                </p>
              </div>
            </div>

            {/* Back to Home Button */}
            <div className="pt-8 border-t border-border">
              <Button asChild className="w-full sm:w-auto">
                <Link href="/">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Users className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-sans text-lg font-bold">Succedify</span>
              </div>
              <p className="text-sm text-muted-foreground">
                AI-powered talent matching for smarter internal hiring decisions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/#features" className="hover:text-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/#pricing" className="hover:text-foreground transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/#demo" className="hover:text-foreground transition-colors">
                    Demo
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/privacy" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/security" className="hover:text-foreground transition-colors">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Succedify. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
