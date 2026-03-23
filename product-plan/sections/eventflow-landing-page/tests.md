# Test Specs: EventFlow Landing Page

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The EventFlow Landing Page is a marketing page selling EventFlow to potential organizers. Tests cover hero rendering, feature cards, how-it-works steps, testimonials, pricing teaser, FAQ accordion, navigation, and CTAs.

---

## User Flow Tests

### Flow 1: Browse Landing Page

**Scenario:** Visitor scrolls through the full landing page

**Setup:**
- Hero with headline, subtitle, and CTAs
- 6 feature cards
- 4 how-it-works steps
- 3 testimonials
- Pricing teaser
- 5 FAQ items

**Steps:**
1. Visitor arrives at the landing page
2. Visitor sees the hero with headline "Events that run themselves"
3. Visitor scrolls past features, how-it-works, testimonials, pricing, FAQ
4. Visitor reaches the footer CTA

**Expected Results:**
- [ ] Hero headline renders: "Events that run themselves"
- [ ] Hero subtitle is visible
- [ ] "Get Started — It's Free" primary CTA button is visible
- [ ] "See How It Works" secondary CTA button is visible
- [ ] 6 feature cards render in a grid
- [ ] Each feature card shows problem label, solution title, and description
- [ ] 4 numbered steps render with titles and descriptions
- [ ] 3 testimonial cards render with quotes, names, and titles
- [ ] Pricing teaser shows headline and "Sign Up Free" CTA
- [ ] 5 FAQ items render as expandable accordions
- [ ] Footer CTA shows "Ready to run your next event?" with CTA button

### Flow 2: Use Navigation

**Scenario:** Visitor uses the sticky nav to jump to sections

**Steps:**
1. Visitor clicks "Features" in the nav bar
2. Page scrolls to the features section
3. Visitor clicks "Pricing" in the nav bar
4. Page scrolls to the pricing section
5. Visitor clicks "FAQ" in the nav bar
6. Page scrolls to the FAQ section

**Expected Results:**
- [ ] Nav bar stays fixed at the top while scrolling
- [ ] Clicking nav links scrolls to the correct sections
- [ ] Nav bar shows EventFlow logo, nav links, Login button, and Get Started button

### Flow 3: Click CTA Buttons

**Scenario:** Visitor clicks various CTAs

**Steps:**
1. Visitor clicks "Get Started — It's Free" in the hero
2. Visitor clicks "Sign Up Free" in the pricing section
3. Visitor clicks "Get Started — It's Free" in the footer CTA
4. Visitor clicks "Log in" in the nav bar

**Expected Results:**
- [ ] All "Get Started" buttons call `onGetStarted`
- [ ] "Log in" button calls `onLogin`
- [ ] "See How It Works" button calls `onSecondaryCta`

---

## Component Interaction Tests

### LandingNav

**Desktop:**
- [ ] Shows logo, 3 nav links (Features, Pricing, FAQ), Login button, Get Started button
- [ ] Nav links are anchor links (#features, #pricing, #faq)

**Mobile:**
- [ ] Shows logo and hamburger menu icon
- [ ] Clicking hamburger opens dropdown with nav links and buttons
- [ ] Clicking a nav link closes the mobile menu

### FaqAccordion

- [ ] All items start collapsed
- [ ] Clicking a question expands its answer
- [ ] Clicking the same question collapses it
- [ ] Only one item is open at a time (clicking a new question closes the previous)
- [ ] Chevron icon rotates when item is open

### FeatureCard

- [ ] Shows icon matching the feature's icon type
- [ ] Shows problem label in uppercase amber text
- [ ] Shows solution title in bold
- [ ] Shows description text

### TestimonialCard

- [ ] Shows quote text in quotation marks
- [ ] Shows author avatar (or initials fallback)
- [ ] Shows author name and title

---

## Edge Cases

- [ ] Hero with no secondaryCta hides the secondary button
- [ ] Pricing with no footnote hides the footnote text
- [ ] Testimonial with null avatarUrl shows initials fallback
- [ ] Very long FAQ answer text wraps correctly when expanded
- [ ] Page renders correctly with 0 features (empty grid)

---

## Accessibility Checks

- [ ] All interactive elements are keyboard accessible
- [ ] FAQ accordion items are focusable and toggleable via keyboard
- [ ] Nav links have proper anchor targets
- [ ] Mobile menu can be opened/closed via keyboard
- [ ] CTA buttons have descriptive text

---

## Sample Test Data

```typescript
const mockHero = {
  headline: "Events that run themselves",
  subtitle: "Everything organizers need to create and manage multi-venue events.",
  primaryCta: "Get Started — It's Free",
  secondaryCta: "See How It Works",
};

const mockFeature = {
  id: "feat_01",
  problem: "Unreadable event schedules",
  solution: "Filterable schedule view",
  description: "Stop sending spreadsheets.",
  icon: "calendar",
};

const mockFaqItem = {
  id: "faq_01",
  question: "Is EventFlow free to use?",
  answer: "Yes — you can create events at no cost.",
};

const mockEmptyFeatures: typeof mockFeature[] = [];
```
