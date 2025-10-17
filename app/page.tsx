"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ArrowRight, Upload, Search, Users, Zap, Shield, Globe, CheckCircle2, Star, Mail } from "lucide-react"
import { useI18n } from "@/lib/i18n/context"
import { LanguageSwitcher } from "@/components/language-switcher"
import { WaitlistModal } from "@/components/waitlist-modal"
import { useState } from "react"

export default function LandingPage() {
  const { t } = useI18n()
  
  // Control variables for conditional features
  const showPricing = false // Set to true when pricing is ready
  const showWaitlistCTA = true // Control waitlist CTAs
  
  const [isWaitlistModalOpen, setIsWaitlistModalOpen] = useState(false)

  const openWaitlistModal = () => setIsWaitlistModalOpen(true)
  const closeWaitlistModal = () => setIsWaitlistModalOpen(false)

  return (
    <div className="min-h-screen bg-background ">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto max-w-6xl flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Users className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-sans text-xl font-bold">Succedify</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="#features"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.landing.nav.features}
            </Link>
            <Link
              href="#demo"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.landing.nav.demo}
            </Link>
            {/* <Link
              href="#pricing"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.landing.nav.pricing}
            </Link> */}
            <Link
              href="#faq"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.landing.nav.faq}
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            {showWaitlistCTA ? (
              <Button size="sm" onClick={openWaitlistModal}>
                <Mail className="mr-2 h-4 w-4" />
                Join Waitlist
              </Button>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/login">{t.landing.nav.signIn}</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link href="/signup">{t.landing.nav.getStarted}</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative">
        {/* Decorative gradients */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-500/25 to-cyan-400/25 blur-3xl" />
          <div className="absolute -bottom-24 left-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-tr from-fuchsia-500/15 to-indigo-400/15 blur-3xl" />
          <div className="absolute -bottom-20 right-1/4 h-72 w-72 translate-x-1/2 rounded-full bg-gradient-to-tr from-emerald-400/12 to-teal-400/12 blur-3xl" />
        </div>
        <div className="container mx-auto max-w-6xl relative py-20 md:py-32 flex justify-center">
          <div className="w-full max-w-5xl text-center">
            <Badge variant="secondary" className="mb-4 inline-flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-primary animate-pulse" />
              {t.landing.hero.badge}
            </Badge>
            <h1 className="font-sans text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl mb-6">
              {t.landing.hero.title}{" "}
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-fuchsia-600 bg-clip-text text-transparent [text-shadow:_0_0_1px_rgb(0_0_0_/_10%)]">
                {t.landing.hero.titleHighlight}
              </span>
            </h1>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto mb-8">
              {t.landing.hero.description}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {showWaitlistCTA ? (
                <>
                  <Button size="lg" onClick={openWaitlistModal} className="w-full sm:w-auto shadow-lg shadow-primary/20 hover:shadow-primary/30">
                    <Mail className="mr-2 h-4 w-4" />
                    Join Waitlist <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button size="lg" variant="outline" asChild className="w-full sm:w-auto bg-transparent hover:bg-white/50/10">
                    <Link href="#demo">{t.landing.hero.watchDemo}</Link>
                  </Button>
                </>
              ) : (
                <>
                  <Button size="lg" asChild className="w-full sm:w-auto shadow-lg shadow-primary/20 hover:shadow-primary/30">
                    <Link href="/signup">
                      {t.landing.hero.startTrial} <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="w-full sm:w-auto bg-transparent hover:bg-white/50/10">
                    <Link href="#demo">{t.landing.hero.watchDemo}</Link>
                  </Button>
                </>
              )}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              {showWaitlistCTA ? "Be the first to experience AI-powered talent matching" : t.landing.hero.trialInfo}
            </p>

            {/* Showcase strip */}
            <div className="mx-auto mt-10 grid w-full max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
              {["AI Matching", "Analytics", "Security", "Multilingual", "Fast", "Scalable"].map((k) => (
                <div key={k} className="rounded-md border bg-background/60 px-3 py-2 text-center text-xs text-muted-foreground backdrop-blur">
                  {k}
                </div>
              ))} 
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto max-w-6xl py-20 bg-muted/30">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl mb-4">{t.landing.features.title}</h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              {t.landing.features.description}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Upload className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle>{t.landing.features.upload.title}</CardTitle>
                <CardDescription>{t.landing.features.upload.description}</CardDescription>
              </CardHeader>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Search className="h-10 w-10 text-cyan-600 mb-2" />
                <CardTitle>{t.landing.features.matching.title}</CardTitle>
                <CardDescription>{t.landing.features.matching.description}</CardDescription>
              </CardHeader>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Zap className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle>{t.landing.features.instant.title}</CardTitle>
                <CardDescription>{t.landing.features.instant.description}</CardDescription>
              </CardHeader>
            </Card>
            {/* <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="h-10 w-10 text-cyan-600 mb-2" />
                <CardTitle>{t.landing.features.secure.title}</CardTitle>
                <CardDescription>{t.landing.features.secure.description}</CardDescription>
              </CardHeader>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Globe className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle>{t.landing.features.multilingual.title}</CardTitle>
                <CardDescription>{t.landing.features.multilingual.description}</CardDescription>
              </CardHeader>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-10 w-10 text-cyan-600 mb-2" />
                <CardTitle>{t.landing.features.collaboration.title}</CardTitle>
                <CardDescription>{t.landing.features.collaboration.description}</CardDescription>
              </CardHeader>
            </Card> */}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="container mx-auto max-w-6xl py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl mb-4">{t.landing.demo.title}</h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">{t.landing.demo.description}</p>
          </div>
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative aspect-video w-full h-full flex items-center justify-center">
                <img
                  src="/demo.gif"
                  alt="Demo GIF"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Testimonials Section */}
      {/* <section className="container mx-auto max-w-6xl py-20 bg-muted/30">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              {t.landing.testimonials.title}
            </h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              {t.landing.testimonials.description}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardDescription className="text-base">{t.landing.testimonials.customer1.quote}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">{t.landing.testimonials.customer1.name}</p>
                <p className="text-sm text-muted-foreground">{t.landing.testimonials.customer1.position}</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardDescription className="text-base">{t.landing.testimonials.customer2.quote}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">{t.landing.testimonials.customer2.name}</p>
                <p className="text-sm text-muted-foreground">{t.landing.testimonials.customer2.position}</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <CardDescription className="text-base">{t.landing.testimonials.customer3.quote}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">{t.landing.testimonials.customer3.name}</p>
                <p className="text-sm text-muted-foreground">{t.landing.testimonials.customer3.position}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section> */}

      {/* Pricing Section */}
      {showPricing && (
        <section id="pricing" className="container mx-auto max-w-6xl py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl mb-4">{t.landing.pricing.title}</h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              {t.landing.pricing.description}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>{t.landing.pricing.starter.name}</CardTitle>
                <CardDescription>{t.landing.pricing.starter.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{t.landing.pricing.starter.price}</span>
                  <span className="text-muted-foreground">{t.landing.pricing.starter.perMonth}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm">{t.landing.pricing.starter.features.employees}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm">{t.landing.pricing.starter.features.searches}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm">{t.landing.pricing.starter.features.support}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm">{t.landing.pricing.starter.features.analytics}</span>
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-transparent" variant="outline" onClick={openWaitlistModal}>
                  <Mail className="mr-2 h-4 w-4" />
                  Join Waitlist
                </Button>
              </CardContent>
            </Card>
            <Card className="border-primary shadow-lg">
              <CardHeader>
                <Badge className="w-fit mb-2">{t.landing.pricing.professional.badge}</Badge>
                <CardTitle>{t.landing.pricing.professional.name}</CardTitle>
                <CardDescription>{t.landing.pricing.professional.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{t.landing.pricing.professional.price}</span>
                  <span className="text-muted-foreground">{t.landing.pricing.professional.perMonth}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm">{t.landing.pricing.professional.features.employees}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm">{t.landing.pricing.professional.features.searches}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm">{t.landing.pricing.professional.features.support}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm">{t.landing.pricing.professional.features.analytics}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm">{t.landing.pricing.professional.features.collaboration}</span>
                  </li>
                </ul>
                <Button className="w-full mt-6" onClick={openWaitlistModal}>
                  <Mail className="mr-2 h-4 w-4" />
                  Join Waitlist
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t.landing.pricing.enterprise.name}</CardTitle>
                <CardDescription>{t.landing.pricing.enterprise.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{t.landing.pricing.enterprise.price}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm">{t.landing.pricing.enterprise.features.employees}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm">{t.landing.pricing.enterprise.features.searches}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm">{t.landing.pricing.enterprise.features.support}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm">{t.landing.pricing.enterprise.features.integrations}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm">{t.landing.pricing.enterprise.features.sla}</span>
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-transparent" variant="outline" onClick={openWaitlistModal}>
                  <Mail className="mr-2 h-4 w-4" />
                  Join Waitlist
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
        </section>
      )}

      {/* FAQ Section */}
      <section id="faq" className="container mx-auto max-w-6xl py-20 bg-muted/30">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl mb-4">{t.landing.faq.title}</h2>
            <p className="text-lg text-muted-foreground text-balance">{t.landing.faq.description}</p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>{t.landing.faq.items.howItWorks.title}</AccordionTrigger>
              <AccordionContent>{t.landing.faq.items.howItWorks.content}</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>{t.landing.faq.items.whatData.title}</AccordionTrigger>
              <AccordionContent>{t.landing.faq.items.whatData.content}</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>{t.landing.faq.items.isDataSecure.title}</AccordionTrigger>
              <AccordionContent>{t.landing.faq.items.isDataSecure.content}</AccordionContent>
            </AccordionItem>
            {/* <AccordionItem value="item-4">
              <AccordionTrigger>{t.landing.faq.items.canTryBeforePurchase.title}</AccordionTrigger>
              <AccordionContent>{t.landing.faq.items.canTryBeforePurchase.content}</AccordionContent>
            </AccordionItem> */}
            <AccordionItem value="item-5">
              <AccordionTrigger>{t.landing.faq.items.whatLanguages.title}</AccordionTrigger>
              <AccordionContent>{t.landing.faq.items.whatLanguages.content}</AccordionContent>
            </AccordionItem>
            {/* <AccordionItem value="item-6">
              <AccordionTrigger>{t.landing.faq.items.howAccurate.title}</AccordionTrigger>
              <AccordionContent>{t.landing.faq.items.howAccurate.content}</AccordionContent>
            </AccordionItem> */}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto max-w-6xl py-20">
        <div className="mx-auto max-w-4xl">
          <Card className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-600 border-0 text-white">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_600px_at_100%_-50%,rgba(255,255,255,0.18),transparent)]" />
            <CardContent className="relative p-12 text-center">
              <h2 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl mb-4">{t.landing.cta.title}</h2>
              <p className="text-lg text-white/90 text-balance max-w-2xl mx-auto mb-8">{t.landing.cta.description}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                {showWaitlistCTA ? (
                  <>
                    <Button size="lg" variant="secondary" onClick={openWaitlistModal} className="w-full sm:w-auto shadow-lg shadow-black/20">
                      <Mail className="mr-2 h-4 w-4" />
                      Join Waitlist <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    {/* <Button
                      size="lg"
                      variant="outline"
                      asChild
                      className="w-full sm:w-auto bg-transparent text-white border-white hover:bg-white/10"
                    >
                      <Link href="/contact">{t.landing.cta.contactSales}</Link>
                    </Button> */}
                  </>
                ) : (
                  <>
                    <Button size="lg" variant="secondary" asChild className="w-full sm:w-auto shadow-lg shadow-black/20">
                      <Link href="/signup">
                        {t.landing.cta.startTrial} <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      asChild
                      className="w-full sm:w-auto bg-transparent text-white border-white hover:bg-white/10"
                    >
                      <Link href="/contact">{t.landing.cta.contactSales}</Link>
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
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
              <p className="text-sm text-muted-foreground">{t.landing.footer.description}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">{t.landing.footer.product.title}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#features" className="hover:text-foreground transition-colors">
                    {t.landing.nav.features}
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="hover:text-foreground transition-colors">
                    {t.landing.nav.pricing}
                  </Link>
                </li>
                <li>
                  <Link href="#demo" className="hover:text-foreground transition-colors">
                    {t.landing.nav.demo}
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-foreground transition-colors">
                    Documentation
                  </Link>
                </li>
              </ul>
            </div>
            {/* <div>
              <h3 className="font-semibold mb-4">{t.landing.footer.company.title}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-foreground transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-foreground transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-foreground transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div> */}
            <div>
              <h3 className="font-semibold mb-4">{t.landing.footer.legal.title}</h3>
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

      {/* Waitlist Modal */}
      <WaitlistModal 
        isOpen={isWaitlistModalOpen} 
        onClose={closeWaitlistModal} 
      />
    </div>
  )
}
