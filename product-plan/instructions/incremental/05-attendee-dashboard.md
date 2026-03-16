# Milestone 5: Attendee Dashboard

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** None (standalone page, no shell)

## Goal

Implement the personal attendee dashboard — a personalized page the attendee sees after authenticating via magic link. It shows the event they're registered for, lets them manage their personal agenda, and shows venue information.

---

## What to Build

A single full-page component with:

1. **Attendee header** — event hero with attendee identity overlay (name, email, registration confirmation)
2. **Schedule section** — "All sessions" / "My agenda" toggle with filters, capacity badges, add/remove agenda buttons
3. **Venue section** — venue cards + embedded map placeholder
4. **Footer** — event branding footer

---

## Components

### AttendeeDashboard

Top-level page component. Manages agenda state (which sessions are in the attendee's personal agenda).

**Props:** See `sections/attendee-dashboard/types.ts` — `AttendeeDashboardProps`

### AttendeeHeader

Full-width hero area showing the event.

- Same visual treatment as `EventHero` on the public page (cover image or gradient)
- Adds an attendee identity strip at the bottom: attendee name, email, "Registered" badge

### AttendeeSchedule

Filterable session list with agenda management.

Toggle bar at top:
- **All sessions** — shows every session
- **My agenda** — shows only sessions the attendee has added

Filter chips: by day, by venue, by track.

View toggle: List / Grid.

Each session card:
- Title, time, venue, track color chip, speaker name
- Capacity badge: "Available" (green), "Limited" (amber), "Full" (red)
- **Add to agenda** button (shown when not in agenda, hidden when full)
- **Remove** button (shown on hover when session is in agenda, red/danger style)

When "My agenda" is selected and agenda is empty: show empty state ("Your agenda is empty. Browse all sessions to add some.")

### AttendeeVenueSection

Same as `VenueSection` on the public event page:
- Numbered venue cards (number, name, address, capacity)
- SVG map placeholder with pins
  - In production: replace with VenueMap component from Milestone 6

---

## Types Reference

```typescript
type ScheduleView = 'list' | 'grid'
type AgendaFilter = 'all' | 'mine'
type CapacityStatus = 'available' | 'limited' | 'full'
```

See `sections/attendee-dashboard/types.ts` for full interfaces.

---

## Design Notes

- "Full" capacity sessions: Add button is disabled and grayed out; capacity badge is red
- "Limited" capacity: Add button still enabled; capacity badge is amber
- The "Remove" button should be a subtle hover reveal (not always visible) to avoid clutter
- Magic link authentication is handled before this page renders — this component assumes the attendee is already authenticated
- No registration form on this page — that's handled by the Public Event Page

---

## Acceptance Criteria

- [ ] Header renders with event hero and attendee identity strip
- [ ] "All sessions" tab shows all sessions
- [ ] "My agenda" tab shows only sessions in the attendee's agenda
- [ ] "My agenda" empty state renders when agenda is empty
- [ ] Day/venue/track filters work in both views
- [ ] List/grid view toggle works
- [ ] "Add to agenda" button calls the add callback and session appears in "My agenda"
- [ ] "Remove" button calls the remove callback and session disappears from "My agenda"
- [ ] Full capacity sessions disable the Add button
- [ ] Capacity badges show correct colors (available=green, limited=amber, full=red)
- [ ] Venue section renders cards and map placeholder
- [ ] Light and dark mode both look correct
- [ ] Page is mobile responsive
