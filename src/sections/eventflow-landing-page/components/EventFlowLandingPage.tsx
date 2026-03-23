import { ArrowRight, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import type { EventFlowLandingPageProps } from '@/../product/sections/eventflow-landing-page/types'
import { LandingNav } from './LandingNav'
import { FeatureCard } from './FeatureCard'
import { TestimonialCard } from './TestimonialCard'
import { FaqAccordion } from './FaqAccordion'

export function EventFlowLandingPage({
  hero,
  navLinks,
  features,
  steps,
  testimonials,
  pricing,
  faqItems,
  footerCta,
  onLogin,
  onGetStarted,
  onSecondaryCta,
}: EventFlowLandingPageProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingNav navLinks={navLinks} onLogin={onLogin} onGetStarted={onGetStarted} />

      {/* ═══════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════ */}
      <section className="relative pt-14 overflow-hidden">
        {/* Dark hero background */}
        <div className="bg-zinc-950 dark:bg-zinc-950 relative">
          {/* Ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[600px] h-[400px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-amber-600/5 rounded-full blur-[80px] pointer-events-none" />

          {/* Subtle grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: '64px 64px',
            }}
          />

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-24 sm:py-32 md:py-40 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-8">
              <Zap className="w-3.5 h-3.5 text-amber-400" strokeWidth={2} />
              <span className="text-xs font-medium text-amber-300 tracking-wide">
                Event management, simplified
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.08]">
              {hero.headline}
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto">
              {hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10">
              <Button
                size="lg"
                onClick={onGetStarted}
                className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold shadow-lg shadow-amber-500/25 hover:shadow-amber-400/30 transition-all px-8"
              >
                {hero.primaryCta}
                <ArrowRight className="w-4 h-4 ml-2" strokeWidth={2} />
              </Button>
              {hero.secondaryCta && (
                <Button
                  size="lg"
                  variant="ghost"
                  onClick={onSecondaryCta}
                  className="text-zinc-400 hover:text-white hover:bg-zinc-800/50"
                >
                  {hero.secondaryCta}
                </Button>
              )}
            </div>

            {/* Trust line */}
            <p className="mt-16 text-xs text-zinc-600 tracking-wide">
              Trusted by conference organizers, tech communities, and event teams worldwide
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FEATURES
      ═══════════════════════════════════════════ */}
      <section id="features" className="scroll-mt-14 py-20 sm:py-28 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Section header */}
          <div className="text-center mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400 mb-3">
              Features
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              Everything you need, nothing you don&rsquo;t
            </h2>
            <p className="mt-3 text-muted-foreground max-w-lg mx-auto text-sm sm:text-base">
              Each feature solves a real problem organizers face every day.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {features.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          HOW IT WORKS
      ═══════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 bg-zinc-50 dark:bg-zinc-900/50 border-y border-zinc-200 dark:border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Section header */}
          <div className="text-center mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400 mb-3">
              How it works
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              Live in minutes, not months
            </h2>
          </div>

          {/* Steps */}
          <div className="space-y-0">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="relative flex gap-5 sm:gap-8"
              >
                {/* Vertical connector line + number */}
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-amber-500 text-zinc-950 flex items-center justify-center text-sm font-bold shrink-0 shadow-sm shadow-amber-500/25">
                    {step.number}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-px flex-1 bg-zinc-200 dark:bg-zinc-700 my-1" />
                  )}
                </div>

                {/* Step content */}
                <div className={`pb-10 ${i === steps.length - 1 ? 'pb-0' : ''}`}>
                  <h3 className="text-base font-semibold text-foreground mt-2">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed max-w-md">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Section header */}
          <div className="text-center mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400 mb-3">
              Testimonials
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              Loved by organizers
            </h2>
          </div>

          {/* Testimonial grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          PRICING TEASER
      ═══════════════════════════════════════════ */}
      <section id="pricing" className="scroll-mt-14 py-20 sm:py-28 bg-zinc-50 dark:bg-zinc-900/50 border-y border-zinc-200 dark:border-zinc-800">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400 mb-3">
            Pricing
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            {pricing.headline}
          </h2>
          <p className="mt-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
            {pricing.description}
          </p>
          <div className="mt-8">
            <Button
              size="lg"
              onClick={onGetStarted}
              className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold shadow-lg shadow-amber-500/25 hover:shadow-amber-400/30 transition-all px-8"
            >
              {pricing.ctaLabel}
              <ArrowRight className="w-4 h-4 ml-2" strokeWidth={2} />
            </Button>
          </div>
          {pricing.footnote && (
            <p className="mt-3 text-xs text-muted-foreground">{pricing.footnote}</p>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FAQ
      ═══════════════════════════════════════════ */}
      <section id="faq" className="scroll-mt-14 py-20 sm:py-28 bg-background">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400 mb-3">
              FAQ
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              Common questions
            </h2>
          </div>

          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOOTER CTA
      ═══════════════════════════════════════════ */}
      <section className="bg-zinc-950 dark:bg-zinc-950 relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-amber-500/8 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            {footerCta.headline}
          </h2>
          <p className="mt-4 text-zinc-400 text-sm sm:text-base">
            {footerCta.subtitle}
          </p>
          <div className="mt-8">
            <Button
              size="lg"
              onClick={onGetStarted}
              className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold shadow-lg shadow-amber-500/25 hover:shadow-amber-400/30 transition-all px-8"
            >
              {footerCta.ctaLabel}
              <ArrowRight className="w-4 h-4 ml-2" strokeWidth={2} />
            </Button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════ */}
      <footer className="bg-zinc-950 dark:bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-amber-500 flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xs font-semibold text-zinc-400">EventFlow</span>
          </div>
          <p className="text-xs text-zinc-600">
            &copy; {new Date().getFullYear()} EventFlow. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
