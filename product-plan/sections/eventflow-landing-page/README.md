# EventFlow Landing Page

## Overview

A public-facing marketing landing page for EventFlow as a product. The page sells the platform to potential organizers by showcasing the full feature suite framed around the problems it solves, with a clear path to sign up or log in.

## User Flows

- Visitor arrives and sees the hero section with tagline and primary CTA
- Visitor scrolls or uses sticky nav links to jump to Features, Pricing, or FAQ sections
- Visitor reads problem-driven feature highlights covering the full suite
- Visitor reviews "How It Works" steps to understand the onboarding flow
- Visitor reads social proof (testimonials from organizers)
- Visitor sees a pricing teaser with CTA to sign up
- Visitor browses FAQ for common questions
- Visitor clicks "Login" to go to the organizer login page
- Visitor clicks "Get Started" to begin organizer onboarding

## Design Decisions

- Standalone page (no app shell) — public marketing page
- Dark hero section (zinc-950) with warm amber glow effects and grid pattern
- Problem-driven feature cards: each shows a problem label, solution title, and description
- Vertical timeline for "How It Works" steps with amber numbered circles
- Testimonial cards with avatars and author info
- Pricing teaser style — no plan tiers, just CTA to sign up
- FAQ accordion with smooth expand/collapse animation
- Sticky nav bar with backdrop blur, responsive mobile hamburger menu
- Footer CTA section matching the dark hero aesthetic

## Data Shapes

**Entities:** Hero, NavLink, Feature, Step, Testimonial, Pricing, FaqItem, FooterCta

## Components Provided

- `EventFlowLandingPage` — Main page orchestrator with all sections
- `LandingNav` — Sticky navigation bar with logo, anchor links, login/CTA buttons, mobile menu
- `FeatureCard` — Problem-to-solution feature card with icon
- `TestimonialCard` — Quote card with avatar and author info
- `FaqAccordion` — Expandable FAQ accordion

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onLogin` | Visitor clicks Login in the nav bar |
| `onGetStarted` | Visitor clicks any Get Started / Sign Up CTA |
| `onSecondaryCta` | Visitor clicks the secondary CTA in the hero |
