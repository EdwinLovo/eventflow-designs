# EventFlow — Product Overview

## Summary

EventFlow is a multi-tenant event management platform where organizers create events with complex schedules and multiple venues, attendees register and build personal agendas, and everyone gets a unified schedule view and venue map — purpose-built for tech weeks, conference series, and community event programs.

## Problems & Solutions

**Unreadable Event Schedules** — EventFlow provides a filterable schedule view grouped by day, venue, and track, plus a personal agenda feature so attendees can mark sessions they plan to attend and see a clean, filtered view of their own day.

**Scattered Venue Information** — EventFlow includes an interactive venue map with pins for every location. Attendees click any pin to see the venue name and address.

**Fragmented Registration** — EventFlow handles both free and paid event registration in a single flow — attendees enter their name and email, complete Stripe Checkout if required, and receive a magic link to their personal dashboard. No accounts, no passwords.

**Organizers Lack Attendance Visibility** — EventFlow gives organizers a dashboard showing total registrations, per-session agenda counts, and a downloadable CSV attendee list.

## Key Features

- Organization and multi-event management with public/private visibility and free/paid ticket types
- Venue management with addresses and coordinates for map rendering
- Schedule builder with sessions, time slots, venue assignments, capacity limits, and track tags
- Public event page with shareable URL, full schedule, and registration flow (Stripe Checkout for paid events)
- Passwordless attendee authentication via email magic link
- Personal agenda builder — attendees add and remove sessions, see capacity warnings, and filter to their agenda
- Filterable schedule view by day, venue, and track
- Interactive venue map (Mapbox GL JS)
- Organizer dashboard with registration counts, per-session interest, and CSV export
- Public organization landing pages for browsing events
- Marketing landing page for organizer acquisition

## Planned Sections

1. **Organizer Login** — Google OAuth sign-in screen for organizers to authenticate and access the platform
2. **Event Management** — Organizer-facing admin for creating and managing organizations, events, venues, and schedule items
3. **Public Event Page** — Shareable public-facing event page with event details, venue list, full schedule, and the registration flow
4. **Attendee Dashboard** — Registered attendee's personal hub showing their events, the full browsable schedule, and their personal agenda
5. **Venue Map** — Reusable interactive map component showing all venue locations as clickable pins with name, address, and directions
6. **Organization Landing Page** — Public-facing page per organization where attendees browse events and navigate to register or purchase tickets
7. **EventFlow Landing Page** — Marketing landing page for EventFlow with hero, feature highlights, testimonials, pricing teaser, FAQ, and sign-up CTAs

## Product Entities

- **Organizer** — Authenticated user who manages organizations and events. Signs in via Google OAuth.
- **Organization** — Top-level tenant — a group or team that runs events. All events, venues, attendees, and registrations are scoped to an organization.
- **Event** — A specific event hosted by an organization, with a defined date range, visibility (public/private), and ticket type (free/paid).
- **Venue** — A physical location for an event with name, address, and coordinates for map display.
- **ScheduleItem** — A single session, talk, workshop, or activity within an event. Assigned to a venue and time slot, with optional capacity, track tag, and speaker info.
- **Attendee** — A person who registers for events. Identified by email. Authenticates via magic link.
- **Registration** — The record of an attendee signing up for a specific event. Tracks payment status.
- **AgendaItem** — A session that an attendee has added to their personal agenda.

## Design System

**Colors:**
- Primary: `amber` — buttons, links, key accents
- Secondary: `slate` — tags, highlights, secondary elements
- Neutral: `zinc` — backgrounds, text, borders

**Typography:**
- Heading: Inter
- Body: Inter
- Mono: JetBrains Mono

## Implementation Sequence

Build EventFlow in milestones:

1. **Shell** — Set up design tokens and application shell (sidebar navigation)
2. **Organizer Login** — Google OAuth sign-in page
3. **Event Management** — Events list + event detail with tabbed management (overview, schedule, venues, registrations, analytics)
4. **Public Event Page** — Public-facing event page with registration modal
5. **Attendee Dashboard** — Personal attendee dashboard with agenda building
6. **Venue Map** — Reusable VenueMap component (used inside event page, dashboard, and event management)
7. **Organization Landing Page** — Public org page with event listings
8. **EventFlow Landing Page** — Marketing page for the product

Each milestone has a dedicated instruction document in `product-plan/instructions/incremental/`.
