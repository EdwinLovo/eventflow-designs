# UI Data Shapes

These types define the shape of data that the UI components expect to receive as props. They represent the **frontend contract** — what the components need to render correctly.

How you model, store, and fetch this data on the backend is an implementation decision. You may combine, split, or extend these types to fit your architecture.

## Entities

- **OrganizerLoginData** — Login page content (tagline, features, notices) — used in: organizer-login
- **FeatureHighlight** — A single feature highlight item on the login page — used in: organizer-login
- **Event** — An event with dates, visibility, ticket type, and registration count — used in: event-management
- **Venue** — A physical location with address and coordinates — used in: event-management, public-event-page, attendee-dashboard, venue-map
- **ScheduleItem** — A session/talk within an event with time, venue, track, speaker, and capacity — used in: event-management, public-event-page, attendee-dashboard
- **Registration** — An attendee's registration record with payment status — used in: event-management
- **Analytics** — Registration stats and per-session interest counts — used in: event-management
- **PublicEvent** — Public-facing event info (name, dates, description, ticket type) — used in: public-event-page
- **AttendeeInfo** — The registered attendee viewing the dashboard — used in: attendee-dashboard
- **AttendeeEvent** — Event info scoped to the attendee's dashboard — used in: attendee-dashboard
- **AttendeeScheduleItem** — Schedule item with capacity status for attendee view — used in: attendee-dashboard
- **VenueMapVenue** — Venue with coordinates for map rendering — used in: venue-map
- **PublicOrganization** — Organization with branding, description, and social links — used in: organization-landing-page
- **OrganizationEvent** — Event card data for organization landing page — used in: organization-landing-page
- **Hero** — Landing page hero section content — used in: eventflow-landing-page
- **Feature** — Product feature highlight (problem/solution) — used in: eventflow-landing-page
- **Step** — How-it-works step — used in: eventflow-landing-page
- **Testimonial** — Social proof quote from an organizer — used in: eventflow-landing-page
- **Pricing** — Pricing teaser content — used in: eventflow-landing-page
- **FaqItem** — FAQ question and answer — used in: eventflow-landing-page

## Per-Section Types

Each section includes its own `types.ts` with the full interface definitions:

- `sections/organizer-login/types.ts`
- `sections/event-management/types.ts`
- `sections/public-event-page/types.ts`
- `sections/attendee-dashboard/types.ts`
- `sections/venue-map/types.ts`
- `sections/organization-landing-page/types.ts`
- `sections/eventflow-landing-page/types.ts`

## Combined Reference

See `overview.ts` for all entity types aggregated in one file.
