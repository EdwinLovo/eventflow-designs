# Milestone 4: Public Event Page

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** None (standalone page, no shell)

## Goal

Implement the public-facing event page that anyone can visit to learn about an event and register. This page is standalone — it has no application shell or navigation.

---

## What to Build

A single full-page component with:

1. **Sticky header** — event title + Register button (or "Registered" badge if already registered)
2. **Event hero** — cover image or dark gradient fallback, event metadata (date, location, ticket type badge, capacity badge)
3. **Schedule section** — filterable list/grid of sessions with day/venue/track filters and view toggle
4. **Venue section** — numbered venue cards + embedded map placeholder
5. **Registration modal** — triggered by the Register button, handles 4 states

---

## Components

### PublicEventPage

Top-level page component. Manages registration state and passes callbacks down.

**Props:** See `sections/public-event-page/types.ts` — `PublicEventPageProps`

### EventHero

Full-width hero area at the top of the page.

- If `coverImageUrl` is provided: shows image with dark gradient overlay
- If not: dark gradient background (slate-900 to slate-800)
- Overlaid content: event name, organizer name, date range, location, badges for ticket type and capacity status
- Register / Registered CTA button (amber)

### ScheduleSection

Filterable session list with:
- Filter dropdowns/chips: by day, by venue, by track
- View toggle: List view / Grid view
- Each session card: title, time, venue name, track color chip, speaker name, capacity badge
- Empty state when filters produce no results

Track colors cycle: amber, blue, emerald, purple, rose.

Capacity badges: "Available" (green), "Limited" (amber), "Full" (red/disabled).

### VenueSection

- Numbered venue cards (number badge, name, address, capacity)
- Below the cards: SVG map placeholder showing pins at each venue's lat/lng
  - In production: replace with VenueMap component from Milestone 6

### RegistrationModal

ShadCN Dialog with 4 states:

1. **idle** — Form with attendee name + email fields + "Register" submit button
2. **loading** — Spinner, form disabled
3. **success** — Confirmation message with event name + "Close" button
4. **already-registered** — Message indicating the attendee is already registered + "Close" button

For paid events: show ticket price and note that payment is handled via Stripe Checkout (redirect after form submit).

---

## Types Reference

```typescript
type Visibility = 'public' | 'private'
type TicketType = 'free' | 'paid'
type ScheduleView = 'list' | 'grid'
type RegistrationState = 'idle' | 'loading' | 'success' | 'already-registered'
```

See `sections/public-event-page/types.ts` for full interfaces.

---

## Design Notes

- Sticky header becomes visible as user scrolls past the hero
- Use `position: sticky; top: 0` with backdrop blur for the header
- Schedule section: list view shows full-width rows, grid view shows 2-3 column cards
- The page is public-facing — no auth state, no sidebar

---

## Acceptance Criteria

- [ ] Page renders hero with cover image or gradient fallback
- [ ] Event metadata (date, location, badges) displays in the hero
- [ ] Schedule section renders sessions
- [ ] Day/venue/track filters work correctly
- [ ] List/grid view toggle works
- [ ] Empty state shows when no sessions match filters
- [ ] Venue section renders venue cards and map placeholder
- [ ] Register button opens the registration modal
- [ ] Registration modal shows all 4 states correctly
- [ ] Already-registered state shows correct message
- [ ] Paid events show price in the modal
- [ ] Sticky header appears on scroll
- [ ] Light and dark mode both look correct
- [ ] Page is mobile responsive
