# Milestone 7: Organization Landing Page

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 4 (Public Event Page) — visitors navigate from org page to event pages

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

Implement a public landing page for each organization (e.g., /org/<slug>) where visitors can browse the organization's events and navigate to register or purchase tickets.

## Overview

The Organization Landing Page is a standalone, public-facing page that showcases an organization's brand and events. Visitors see a hero section with the organization's cover image, logo, name, description, and social links, followed by a chronological grid of event cards. Events are separated into upcoming and past, with past events visually dimmed.

**Key Functionality:**
- Display organization hero with branding (cover image, logo, name, description, social links)
- Show a responsive grid of rich event cards (cover image, name, dates, venue, ticket type/price)
- Separate upcoming events from past events, with past events dimmed
- Navigate to the Public Event Page when an event card is clicked
- Show an empty state when no events are published

## Components Provided

Copy the section components from `product-plan/sections/organization-landing-page/components/`:

- `OrganizationLandingPage` — Main page component with branded header, hero, event grid, and footer
- `OrgHero` — Hero section with cover image (or gradient fallback), org logo (or initial letter fallback), name, description, and social links
- `EventCard` — Rich event card with cover image, free/paid badge, date range, venue name, description, and hover interactions

## Props Reference

The components expect these data shapes (see `types.ts` for full definitions):

**Data props:**

- `organization: PublicOrganization` — Organization with id, name, slug, description, logoUrl, coverImageUrl, socialLinks
- `events: OrganizationEvent[]` — Array of events with id, name, slug, description, coverImageUrl, startDate, endDate, venueName, ticketType, ticketPriceCents, isUpcoming

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onEventClick` | Visitor clicks an event card (receives event ID) |

## Expected User Flows

### Flow 1: Browse Organization Events

1. Visitor navigates to /org/<slug>
2. Visitor sees the organization hero with logo, name, description, and social links
3. Visitor scrolls to see upcoming events in a card grid
4. Visitor scrolls further to see past events (dimmed styling)
5. **Outcome:** Visitor can browse all public events for this organization

### Flow 2: Navigate to Event Page

1. Visitor sees an event card with name, dates, venue, and price
2. Visitor clicks the event card
3. **Outcome:** `onEventClick` fires with the event ID — route to /events/<slug>

### Flow 3: View Organization With No Events

1. Visitor navigates to /org/<slug> for an organization with no published events
2. Visitor sees the hero, but below it an empty state: calendar icon + "No events yet" message
3. **Outcome:** Visitor understands there are no events and can check back later

## Empty States

- **No events:** Calendar icon + "No events yet" heading + "[org name] hasn't published any events. Check back soon."
- **No logo:** Amber circle with the organization's first initial letter
- **No cover image:** Dark gradient fallback with subtle cross pattern

## Testing

See `product-plan/sections/organization-landing-page/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/organization-landing-page/README.md` — Feature overview and design intent
- `product-plan/sections/organization-landing-page/tests.md` — UI behavior test specs
- `product-plan/sections/organization-landing-page/components/` — React components
- `product-plan/sections/organization-landing-page/types.ts` — TypeScript interfaces
- `product-plan/sections/organization-landing-page/sample-data.json` — Test data

## Done When

- [ ] Page renders at /org/<slug> with organization data
- [ ] Hero shows cover image (or gradient fallback), logo (or initial fallback), name, description, social links
- [ ] Upcoming events render in a responsive card grid
- [ ] Past events render below with dimmed styling
- [ ] Clicking an event card navigates to the Public Event Page
- [ ] Free events show "Free" badge, paid events show formatted price
- [ ] Empty state displays when organization has no events
- [ ] Responsive on mobile (single column) and desktop (3-column grid)
- [ ] Light and dark mode both look correct
