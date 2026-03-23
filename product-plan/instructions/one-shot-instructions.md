# EventFlow — One-Shot Implementation Instructions

> **Provide alongside:** `product-overview.md`
> **Use this file when:** You want to implement the entire EventFlow application in a single session.

This document combines all milestones in implementation order. Follow each milestone in sequence — later milestones depend on earlier ones.

---

# Milestone 1: Shell

> **Prerequisites:** None

## Goal

Implement the persistent application shell that wraps all authenticated sections of EventFlow. This includes the sidebar navigation, organization switcher, and user menu.

---

## What to Build

### Layout Pattern

The shell uses a sidebar layout:
- **Left sidebar** — fixed width, full height, contains logo, org switcher, nav items, user menu
- **Main content area** — scrollable, fills remaining width

```
┌──────────────────┬──────────────────────────────────┐
│  Sidebar         │  Main Content (scrollable)        │
│  - Logo          │                                   │
│  - OrgHeader     │  <children />                     │
│  - Nav items     │                                   │
│  - UserMenu      │                                   │
└──────────────────┴──────────────────────────────────┘
```

On mobile, the sidebar collapses to a top bar or hamburger menu (implementation detail left to you).

---

## Components

### AppShell

Wraps authenticated pages. Renders the sidebar and a scrollable main area.

**Props:**
```typescript
interface AppShellProps {
  orgs: Org[]
  activeOrgId: string | null
  onOrgChange: (orgId: string) => void
  user: User
  onLogout: () => void
  navItems: NavItem[]
  activeNavItemId: string
  children: React.ReactNode
}
```

### MainNav

The sidebar component. Renders logo, OrgHeader, nav items list, and UserMenu at bottom.

**Nav item structure:**
```typescript
interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  href: string
}
```

Active nav item is highlighted (amber accent).

### OrgHeader

Organization switcher shown at the top of the sidebar below the logo.

- Shows the current org name and a chevron icon
- Click opens a dropdown listing all orgs the user belongs to
- Selecting an org calls `onOrgChange(orgId)`
- If no org exists, shows "No organization" placeholder with a "Create org" option

### UserMenu

Shown at the bottom of the sidebar.

- Shows user avatar (initials fallback if no photo), name, and email
- Click opens a dropdown with: Theme toggle (light/dark), Logout button

---

## Design Tokens to Apply

- **Primary accent:** `amber-500` / `amber-400` (dark mode)
- **Sidebar background:** `zinc-950` (dark), `zinc-100` (light)
- **Active nav item:** amber left border + amber text
- **Logo text:** "EventFlow" in `font-semibold`

See `design-system/tokens.css` and `design-system/tailwind-colors.md` for full token reference.

---

## Acceptance Criteria

- [ ] Sidebar renders with logo, org switcher, nav items, and user menu
- [ ] Active nav item is visually highlighted
- [ ] Org switcher dropdown opens/closes on click
- [ ] Selecting an org calls `onOrgChange` with the correct id
- [ ] "No organization" empty state renders when `orgs` is empty
- [ ] User menu dropdown shows theme toggle and logout button
- [ ] Logout button calls `onLogout`
- [ ] Shell is responsive (sidebar collapses or adapts on small screens)
- [ ] Light and dark mode both look correct

---

# Milestone 2: Organizer Login

> **Prerequisites:** None (standalone page, no shell)

## Goal

Implement the full-screen login page that organizers use to sign in to EventFlow with Google OAuth.

---

## What to Build

A full-screen, centered login card with:
- EventFlow branding (logo + tagline)
- A short list of feature highlights (icons + text)
- A "Continue with Google" button
- Loading and error states

The page has no navigation chrome — it is completely standalone.

---

## Component

### OrganizerLogin

**File:** `sections/organizer-login/components/OrganizerLogin.tsx`

**Props:**
```typescript
interface OrganizerLoginProps {
  data: OrganizerLoginData
  loginState: LoginState           // 'idle' | 'loading' | 'error'
  errorMessage?: string
  onGoogleLogin: () => void
}

interface OrganizerLoginData {
  appName: string
  tagline: string
  features: FeatureHighlight[]
}

interface FeatureHighlight {
  icon: FeatureIcon               // 'calendar' | 'users' | 'chart' | 'ticket'
  title: string
  description: string
}
```

---

## Design

- Full-screen centered layout (`min-h-screen flex items-center justify-center`)
- Subtle dot-grid background pattern (CSS `radial-gradient` or SVG pattern)
- Card with amber top accent bar (3–4px, full width)
- "Continue with Google" button: white bg, Google logo SVG, border, hover shadow
- Loading state: spinner inside button, button disabled
- Error state: red error message shown below the button
- Feature highlights: icon (amber colored) + title + short description, stacked vertically

---

## Acceptance Criteria

- [ ] Page renders full-screen with centered card
- [ ] App name and tagline are displayed
- [ ] Feature highlights list renders correctly (icon + title + description)
- [ ] "Continue with Google" button calls `onGoogleLogin` when clicked
- [ ] Loading state disables the button and shows a spinner
- [ ] Error state shows `errorMessage` in red below the button
- [ ] Light and dark mode both look correct

---

# Milestone 3: Event Management

> **Prerequisites:** Milestone 1 (Shell)

## Goal

Implement the authenticated event management section where organizers create, view, and manage their events. This section lives inside the shell.

---

## What to Build

A two-view section:

1. **Event List** — table of all events for the active org with a "New Event" button
2. **Event Detail** — tabbed detail view for a single event

---

## Components

### EventList

Renders a table of events. Each row shows: title, dates, visibility badge, ticket type badge, registration count. Row hover reveals Edit and Delete actions.

Empty state: centered illustration + "No events yet" message + "Create your first event" button.

**Key callbacks:** `onEventClick(eventId)`, `onNewEvent()`, `onEditEvent(eventId)`, `onDeleteEvent(eventId)`

### EventRow

A single row in the events table. Handles hover state to show action buttons.

### EventFormModal

ShadCN Dialog for creating or editing an event.

Fields:
- Title (text input)
- Description (textarea)
- Start date + End date (date pickers)
- Visibility: Public / Private (segmented toggle)
- Ticket type: Free / Paid (segmented toggle)
- Ticket price (number input, shown only when Paid is selected)
- Max capacity (number input, optional)

**Key callbacks:** `onSave(eventData)`, `onClose()`

### EventDetail

Sticky header showing: back arrow, event title, status badge, Edit button.

Tab bar with 5 tabs:
- **Overview** — event metadata (dates, visibility, ticket type, capacity)
- **Schedule** — sessions list + add/edit sessions
- **Venues** — venues list + add/edit venues
- **Registrations** — registrations table + CSV export
- **Analytics** — registration count stat + session interest chart

### OverviewTab

Shows event metadata as labeled info cards: start/end dates, visibility, ticket type, capacity used/max.

### ScheduleTab

Table of schedule sessions. Each row: title, start time, end time, venue, track color chip, speaker name. "Add session" button opens `SessionFormModal`.

`SessionFormModal` fields: title, description, start time, end time, venue (select), track (select), speaker name.

### VenuesTab

List of venues. Each card: name, address, capacity. "Add venue" button opens `VenueFormModal`.

`VenueFormModal` fields: name, address, capacity (number), latitude, longitude.

### RegistrationsTab

Table of registrations: attendee name, email, registration date, payment status badge (paid/free/pending/refunded), ticket count. CSV export button in the header.

### AnalyticsTab

- Total registrations stat (large number + label)
- Session interest list: each session shows name + progress bar filled to `(interested / totalRegistrations) * 100%`

---

## Types Reference

```typescript
type Visibility = 'public' | 'private'
type TicketType = 'free' | 'paid'
type PaymentStatus = 'paid' | 'free' | 'pending' | 'refunded'
type EventDetailTab = 'overview' | 'schedule' | 'venues' | 'registrations' | 'analytics'
```

See `sections/event-management/types.ts` for full interfaces.

---

## Design Notes

- Track color chips use a fixed palette: amber, blue, emerald, purple, rose (cycling by index)
- Payment status badges use semantic colors: paid=green, free=zinc, pending=amber, refunded=red
- Visibility badge: public=emerald, private=zinc
- Ticket type badge: free=zinc, paid=amber

---

## Acceptance Criteria

- [ ] Event list renders all events with correct metadata
- [ ] Empty state shows when no events exist
- [ ] "New Event" button opens the create modal
- [ ] Event row hover reveals Edit and Delete buttons
- [ ] EventFormModal pre-fills data when editing
- [ ] Ticket price field appears only when "Paid" is selected
- [ ] Clicking an event row navigates to EventDetail
- [ ] Back arrow in EventDetail returns to the list
- [ ] All 5 tabs render their correct content
- [ ] Session form modal opens from ScheduleTab
- [ ] Venue form modal opens from VenuesTab
- [ ] CSV export button is visible in RegistrationsTab
- [ ] Analytics tab shows registration count and session interest bars
- [ ] Light and dark mode both look correct

---

# Milestone 4: Public Event Page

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

---

# Milestone 5: Attendee Dashboard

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

---

# Milestone 6: Venue Map

> **Prerequisites:** Milestone 4 (Public Event Page) and/or Milestone 5 (Attendee Dashboard)

## Goal

Implement the reusable embedded VenueMap component and integrate it into the sections that currently use SVG map placeholders.

---

## What to Build

### VenueMap

A self-contained, embeddable map component that renders venue pins and handles click interactions.

**File:** `sections/venue-map/components/VenueMap.tsx`

**Props:**
```typescript
interface VenueMapProps {
  venues: VenueMapVenue[]
  /** Called when a venue pin is clicked, with the venue's id */
  onVenueClick?: (venueId: string) => void
}

interface VenueMapVenue {
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
}
```

---

## Behavior

### Pin Rendering
- One numbered pin per venue (1-based index)
- Pin colors cycle: amber, blue, emerald, purple, red
- Pins show a truncated venue name label below (max 15 chars)
- Connection lines drawn between consecutive venue pins (dashed, amber, low opacity)

### Active Pin State
- Clicking a pin activates it: pulse ring highlight + enlarged glow
- Active pin's popup appears

### Popup
- Shows: venue name (bold), address (with map pin icon), "Get directions" link
- "Get directions" opens `https://www.google.com/maps/dir/?api=1&destination={encoded address}` in a new tab
- X button closes the popup
- Clicking the same active pin again closes the popup
- Clicking the map background (not a pin) closes the popup
- Popup position is clamped to stay within the map bounds

### Empty State
- Returns `null` when `venues` is an empty array

---

## Implementation Note

The current design uses an SVG placeholder that calculates pin positions from lat/lng using linear interpolation. In production, **replace the SVG with a Mapbox GL JS implementation**:

1. Initialize a Mapbox GL JS map in the container div
2. Add a marker at each venue's lat/lng
3. On marker click, set the active venue and show the React-rendered popup overlay (position it over the marker)
4. The `onVenueClick` callback should still fire

The React popup overlay (venue name, address, directions link, X button) does not need to change — only the underlying map renderer changes.

---

## Integration

After building VenueMap, replace the static map placeholders in:

1. **Public Event Page** (`VenueSection.tsx`) — replace `MapPlaceholder` with `<VenueMap venues={venues} />`
2. **Attendee Dashboard** (`AttendeeVenueSection.tsx`) — replace `MapPlaceholder` with `<VenueMap venues={venues} />`
3. **Event Management Venues Tab** (`VenuesTab.tsx`) — optionally embed below the venue list

---

## Accessibility

- SVG map container: `aria-label="Venue map"`
- Close button: `aria-label="Close"`
- Directions link: `rel="noopener noreferrer"` + `target="_blank"`

---

## Dependencies

- Lucide React: `X`, `MapPin`, `ExternalLink`
- (Production) Mapbox GL JS + `mapbox-gl` CSS

---

## Acceptance Criteria

- [ ] One pin renders per venue with correct number and color
- [ ] Pin label shows venue name (truncated to 15 chars if needed)
- [ ] Connection lines appear between consecutive pins
- [ ] Clicking a pin opens the popup with correct venue data
- [ ] Active pin shows pulse ring highlight
- [ ] `onVenueClick` is called with the correct venue id
- [ ] Clicking the X button closes the popup
- [ ] Clicking the same pin again closes the popup
- [ ] Clicking the map background closes the popup
- [ ] "Get directions" link opens correct Google Maps URL in new tab
- [ ] Popup stays within map bounds
- [ ] Empty venues array renders nothing
- [ ] SVG has `aria-label="Venue map"`, close button has `aria-label="Close"`
- [ ] Light and dark mode both look correct

---

# Milestone 7: Organization Landing Page

> **Prerequisites:** Milestone 4 (Public Event Page) — visitors navigate from org page to event pages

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

---

# Milestone 8: EventFlow Landing Page

> **Prerequisites:** Milestone 2 (Organizer Login) — "Login" and "Get Started" CTAs link to login/onboarding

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
