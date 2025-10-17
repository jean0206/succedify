import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, ArrowLeft } from "lucide-react"

export default function PrivacyPolicyPage() {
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
            <h1 className="font-sans text-4xl font-bold tracking-tight sm:text-5xl mb-4">Privacy Policy</h1>
            <p className="text-lg text-muted-foreground">Last updated: January 16, 2025</p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="container mx-auto max-w-4xl pb-20">
        <Card>
          <CardContent className="p-8 md:p-12 space-y-8">
            {/* Introduction */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Introduction</h2>
              <p className="text-muted-foreground leading-relaxed">
                Welcome to Succedify. We are committed to protecting your privacy and the privacy of your employees'
                data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when
                you use our AI-powered talent matching platform. Please read this privacy policy carefully. If you do
                not agree with the terms of this privacy policy, please do not access the platform.
              </p>
            </div>

            {/* Information We Collect */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Information We Collect</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Employee Data</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our platform only requests basic employee information such as names, job titles, skills, experience,
                    education, and certifications. We do not collect or require email addresses, identification
                    documents, or other sensitive personal information. This data is used exclusively to provide our
                    AI-powered matching services.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Usage Data</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We automatically collect information about how you interact with our platform, including search
                    queries, features used, pages viewed, time spent on pages, and other diagnostic data. This helps us
                    improve our services and user experience.
                  </p>
                </div>
              </div>
            </div>

            {/* How We Use Your Information */}
            <div>
              <h2 className="text-2xl font-bold mb-4">How We Use Your Information</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We use the information we collect for the following purposes:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>To provide, operate, and maintain our AI-powered talent matching services</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>To process your searches and generate candidate recommendations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>To improve, personalize, and expand our services</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>To communicate with you about updates, security alerts, and support</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>To monitor and analyze usage patterns and trends</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>To detect, prevent, and address technical issues and security threats</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>To comply with legal obligations and enforce our terms of service</span>
                </li>
              </ul>
            </div>

            {/* AI and Machine Learning */}
            <div>
              <h2 className="text-2xl font-bold mb-4">AI and Machine Learning</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our platform uses advanced artificial intelligence and machine learning algorithms to analyze employee
                data and provide matching recommendations. Here's how we handle your data in our AI systems:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Employee data is processed to create vector embeddings for similarity matching</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Your data is used only for your organization's matching purposes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>We may use aggregated, anonymized data to improve our AI models</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Individual employee data is never used to train models accessible to other organizations</span>
                </li>
              </ul>
            </div>

            {/* Data Security */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Data Security</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We take data security seriously and implement the following measures to protect your information:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>All data transmission is secured using HTTPS encryption</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    The platform only requests basic information like names, not emails or identification documents
                  </span>
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                However, no method of transmission over the Internet or electronic storage is 100% secure. While we
                strive to use commercially acceptable means to protect your data, we cannot guarantee its absolute
                security.
              </p>
            </div>

            {/* Data Retention */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Data Retention</h2>
              <p className="text-muted-foreground leading-relaxed">
                We retain your account information and employee data for as long as your account is active or as needed
                to provide you services. If you close your account, we will delete your data within 90 days, except
                where we are required to retain it for legal, regulatory, or security purposes. You can request
                immediate deletion of your data by contacting us at privacy@succedify.com.
              </p>
            </div>

            {/* Data Sharing and Disclosure */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Data Sharing and Disclosure</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We do not sell, trade, or rent your employee data to third parties. We may share your information only
                in the following circumstances:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>With your consent:</strong> When you explicitly authorize us to share your data
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>Service providers:</strong> With trusted third-party service providers who assist in
                    operating our platform (e.g., cloud hosting, analytics) under strict confidentiality agreements
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>Legal requirements:</strong> When required by law, court order, or government regulation
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>Business transfers:</strong> In connection with a merger, acquisition, or sale of assets
                    (with advance notice to you)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>Protection of rights:</strong> To protect our rights, property, or safety, or that of our
                    users or the public
                  </span>
                </li>
              </ul>
            </div>

            {/* Your Rights */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Depending on your location, you may have the following rights regarding your data:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>Access:</strong> Request a copy of the personal data we hold about you
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>Correction:</strong> Request correction of inaccurate or incomplete data
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>Deletion:</strong> Request deletion of your data (subject to legal obligations)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>Portability:</strong> Request transfer of your data to another service
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>Objection:</strong> Object to processing of your data for certain purposes
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>
                    <strong>Restriction:</strong> Request restriction of processing in certain circumstances
                  </span>
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                To exercise these rights, please contact us at privacy@succedify.com. We will respond to your request
                within 30 days.
              </p>
            </div>

            {/* International Data Transfers */}
            <div>
              <h2 className="text-2xl font-bold mb-4">International Data Transfers</h2>
              <p className="text-muted-foreground leading-relaxed">
                Your data may be transferred to and processed in countries other than your country of residence. These
                countries may have data protection laws that are different from the laws of your country. We ensure that
                such transfers comply with applicable data protection laws and implement appropriate safeguards,
                including standard contractual clauses approved by the European Commission.
              </p>
            </div>

            {/* Children's Privacy */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Children's Privacy</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our platform is not intended for use by individuals under the age of 18. We do not knowingly collect
                personal information from children under 18. If you become aware that a child has provided us with
                personal information, please contact us immediately, and we will take steps to delete such information.
              </p>
            </div>

            {/* Compliance */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Regulatory Compliance</h2>
              <p className="text-muted-foreground leading-relaxed">
                Succedify is committed to complying with applicable data protection regulations, including:
              </p>
              <ul className="space-y-2 text-muted-foreground mt-4">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>General Data Protection Regulation (GDPR) for European users</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>California Consumer Privacy Act (CCPA) for California residents</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Other applicable regional and national data protection laws</span>
                </li>
              </ul>
            </div>

            {/* Changes to Privacy Policy */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Changes to This Privacy Policy</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new
                Privacy Policy on this page and updating the "Last updated" date. We will also notify you via email or
                through a prominent notice on our platform prior to the change becoming effective. You are advised to
                review this Privacy Policy periodically for any changes.
              </p>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-muted/50 p-6 rounded-lg space-y-2">
                <p className="text-foreground">
                  <strong>Email:</strong> privacy@succedify.com
                </p>
                <p className="text-foreground">
                  <strong>Data Protection Officer:</strong> dpo@succedify.com
                </p>
                <p className="text-foreground">
                  <strong>Address:</strong> Succedify Inc., 123 Innovation Drive, San Francisco, CA 94105, USA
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
