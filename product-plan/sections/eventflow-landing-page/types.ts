export interface Hero {
  headline: string
  subtitle: string
  primaryCta: string
  secondaryCta?: string
}

export interface NavLink {
  label: string
  anchor: string
}

export interface Feature {
  id: string
  problem: string
  solution: string
  description: string
  icon: string
}

export interface Step {
  number: number
  title: string
  description: string
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  title: string
  avatarUrl?: string | null
}

export interface Pricing {
  headline: string
  description: string
  ctaLabel: string
  footnote?: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface FooterCta {
  headline: string
  subtitle: string
  ctaLabel: string
}

export interface EventFlowLandingPageProps {
  hero: Hero
  navLinks: NavLink[]
  features: Feature[]
  steps: Step[]
  testimonials: Testimonial[]
  pricing: Pricing
  faqItems: FaqItem[]
  footerCta: FooterCta
  /** Called when visitor clicks Login in the nav bar */
  onLogin?: () => void
  /** Called when visitor clicks any Get Started / Sign Up CTA */
  onGetStarted?: () => void
  /** Called when visitor clicks the secondary CTA (e.g., See How It Works) */
  onSecondaryCta?: () => void
}
