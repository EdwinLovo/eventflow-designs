# Milestone 8: EventFlow Landing Page

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 2 (Organizer Login) — "Login" and "Get Started" CTAs link to login/onboarding

---

## About This Handoff

**What you're receiving:**
- Finished UI designs (React components with full styling)
- Product requirements and user flow specifications
- Design system tokens (colors, typography)
- Sample data showing the shape of data components expect
- Test specs focused on user-facing behavior

**Your job:**
- Integrate these components into your application
- Wire up callback props to your routing and business logic
- Replace sample data with real data from your backend
- Implement loading, error, and empty states

The components are props-based — they accept data and fire callbacks. How you architect the backend, data layer, and business logic is up to you.

---

## Goal

Implement a public-facing marketing landing page for EventFlow that sells the platform to potential organizers and provides a clear path to sign up or log in.

## Overview

The EventFlow Landing Page is a full marketing page with multiple sections: sticky navigation, hero, problem-driven feature highlights, how-it-works steps, testimonials, pricing teaser, FAQ accordion, and a closing CTA. The page is standalone (no app shell) and designed to convert visitors into organizer sign-ups.

**Key Functionality:**
- Sticky nav bar with anchor links to page sections, plus Login and Get Started buttons
- Dark hero section with headline, subtitle, and primary/secondary CTAs
- 6 problem-driven feature cards covering the full EventFlow suite
- 4-step "How It Works" vertical timeline
- 3 testimonial cards with quotes and author info
- Pricing teaser with sign-up CTA (no plan tiers)
- FAQ accordion with 5 expandable items
- Footer CTA banner matching the hero aesthetic

## Components Provided

Copy the section components from `product-plan/sections/eventflow-landing-page/components/`:

- `EventFlowLandingPage` — Main page orchestrator with all sections
- `LandingNav` — Fixed navigation bar with logo, anchor links, login/CTA buttons, and responsive mobile hamburger menu
- `FeatureCard` — Problem-to-solution feature card with icon, problem label, solution title, and description
- `TestimonialCard` — Quote card with quotation marks, author avatar (with initials fallback), name, and title
- `FaqAccordion` — Expandable accordion with single-open behavior and chevron rotation animation

## Props Reference

The components expect these data shapes (see `types.ts` for full definitions):

**Data props:**

- `hero: Hero` — Headline, subtitle, primaryCta text, optional secondaryCta text
- `navLinks: NavLink[]` — Array of anchor links (label + anchor)
- `features: Feature[]` — Array of features (problem, solution, description, icon)
- `steps: Step[]` — Array of numbered steps (number, title, description)
- `testimonials: Testimonial[]` — Array of quotes (quote, name, title, avatarUrl)
- `pricing: Pricing` — Headline, description, ctaLabel, optional footnote
- `faqItems: FaqItem[]` — Array of FAQ items (question, answer)
- `footerCta: FooterCta` — Headline, subtitle, ctaLabel

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onLogin` | Visitor clicks "Log in" in the nav bar |
| `onGetStarted` | Visitor clicks any "Get Started" or "Sign Up" CTA |
| `onSecondaryCta` | Visitor clicks the secondary CTA in the hero |

## Expected User Flows

### Flow 1: Browse the Landing Page

1. Visitor arrives at the landing page
2. Visitor reads the hero headline and subtitle
3. Visitor scrolls through features, how-it-works, testimonials, pricing, FAQ
4. **Outcome:** Visitor understands EventFlow's value proposition

### Flow 2: Sign Up via CTA

1. Visitor reads the hero and clicks "Get Started — It's Free"
2. **Outcome:** `onGetStarted` fires — route to organizer onboarding

### Flow 3: Navigate via Sticky Nav

1. Visitor clicks "Pricing" in the sticky nav bar
2. Page scrolls to the pricing section
3. Visitor clicks "Sign Up Free"
4. **Outcome:** `onGetStarted` fires — route to organizer onboarding

### Flow 4: Browse FAQ

1. Visitor scrolls to the FAQ section
2. Visitor clicks a question to expand the answer
3. Visitor clicks another question — the previous one collapses
4. **Outcome:** Visitor finds answers to common questions

## Empty States

No primary empty states — the landing page content is static/CMS-driven. If the features or FAQ arrays were empty, the sections would simply not render visible content.

## Testing

See `product-plan/sections/eventflow-landing-page/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/eventflow-landing-page/README.md` — Feature overview and design intent
- `product-plan/sections/eventflow-landing-page/tests.md` — UI behavior test specs
- `product-plan/sections/eventflow-landing-page/components/` — React components
- `product-plan/sections/eventflow-landing-page/types.ts` — TypeScript interfaces
- `product-plan/sections/eventflow-landing-page/sample-data.json` — Test data

## Done When

- [ ] Landing page renders with all 8 sections (nav, hero, features, how-it-works, testimonials, pricing, FAQ, footer CTA)
- [ ] Sticky nav stays fixed on scroll with backdrop blur
- [ ] Nav anchor links scroll to correct page sections
- [ ] Mobile hamburger menu opens/closes and shows nav links + buttons
- [ ] Hero renders with dark background, amber glow, headline, subtitle, and CTAs
- [ ] 6 feature cards render in a responsive grid with problem labels and solution titles
- [ ] 4 how-it-works steps render with numbered circles and connector lines
- [ ] 3 testimonial cards render with quotes and author info
- [ ] Pricing teaser renders with headline and CTA
- [ ] FAQ accordion items expand/collapse with only one open at a time
- [ ] All "Get Started" CTAs call `onGetStarted`
- [ ] "Log in" button calls `onLogin`
- [ ] Responsive on mobile
- [ ] Light and dark mode both look correct
