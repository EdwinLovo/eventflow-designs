# Test Specs: Organization Landing Page

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The Organization Landing Page is a public page at /org/<slug> where visitors browse an organization's events. Tests cover hero rendering, event card display, upcoming/past separation, and empty states.

---

## User Flow Tests

### Flow 1: Browse Organization Events

**Scenario:** Visitor arrives at organization page and browses events

**Setup:**
- Organization with name, description, logo, cover image, and social links
- 5 upcoming events and 2 past events (mix of free and paid)

**Steps:**
1. Visitor navigates to /org/utah-tech-week
2. Visitor sees the organization hero with logo, name, and description
3. Visitor sees social links (Twitter, LinkedIn, website)
4. Visitor scrolls to see "Upcoming Events" section with 5 event cards
5. Visitor scrolls further to see "Past Events" section with 2 event cards

**Expected Results:**
- [ ] Organization name "Utah Tech Week" appears in the hero
- [ ] Organization description is visible
- [ ] Social links render as clickable icons
- [ ] Cover image displays behind the hero (or gradient fallback if no image)
- [ ] Organization logo displays (or initial letter fallback)
- [ ] "Upcoming Events" heading shows with count "5"
- [ ] "Past Events" heading shows with count "2"
- [ ] Past event cards appear dimmed (reduced opacity)

### Flow 2: Click Event Card

**Scenario:** Visitor clicks an event card to view details

**Steps:**
1. Visitor sees an event card with name, dates, venue, and price
2. Visitor clicks the event card

**Expected Results:**
- [ ] `onEventClick` callback fires with the correct event ID
- [ ] Card shows hover state (shadow, border highlight, title color change)
- [ ] "View event & register" text appears on hover

---

## Empty State Tests

### No Events

**Scenario:** Organization has no published events

**Setup:**
- Organization exists with valid data
- Events array is empty (`[]`)

**Expected Results:**
- [ ] Hero still renders with organization info
- [ ] Empty state shows: calendar icon, "No events yet" heading
- [ ] Shows message: "[org name] hasn't published any events. Check back soon."

---

## Component Interaction Tests

### EventCard

**Renders correctly:**
- [ ] Displays event name
- [ ] Shows formatted date range (e.g., "Jun 15–16, 2026")
- [ ] Shows venue name with map pin icon
- [ ] Shows "Free" badge for free events
- [ ] Shows formatted price (e.g., "$299") badge for paid events
- [ ] Shows cover image when provided
- [ ] Shows gradient fallback when no cover image

**Past events:**
- [ ] Card has reduced opacity
- [ ] Cover image is grayscale
- [ ] "Past" badge appears on the image

### OrgHero

**Renders correctly:**
- [ ] Shows organization logo or initial letter fallback
- [ ] Shows organization name as h1
- [ ] Shows description text
- [ ] Social links open in new tab with correct URLs

---

## Edge Cases

- [ ] Organization with no social links renders hero without social section
- [ ] Organization with no logo shows initial letter in amber circle
- [ ] Organization with no cover image shows gradient fallback
- [ ] Event with null coverImageUrl shows branded placeholder
- [ ] Single-day event shows "Jun 17, 2026" (not a range)
- [ ] Very long event description is truncated to 2 lines

---

## Accessibility Checks

- [ ] Event cards are focusable via keyboard (they are buttons)
- [ ] Focus ring is visible on event cards
- [ ] Social links have title attributes
- [ ] Cover images have appropriate alt text

---

## Sample Test Data

```typescript
const mockOrganization = {
  id: "org_01",
  name: "Utah Tech Week",
  slug: "utah-tech-week",
  description: "Utah's premier week-long celebration of technology.",
  logoUrl: null,
  coverImageUrl: "https://example.com/cover.jpg",
  socialLinks: [
    { platform: "twitter" as const, url: "https://twitter.com/utahtechweek" },
  ],
};

const mockEvents = [
  {
    id: "evt_01",
    name: "Main Conference",
    slug: "main-conference",
    description: "Two-day flagship conference.",
    coverImageUrl: "https://example.com/event.jpg",
    startDate: "2026-06-15",
    endDate: "2026-06-16",
    venueName: "The Grand America Hotel",
    ticketType: "paid" as const,
    ticketPriceCents: 29900,
    isUpcoming: true,
  },
];

const mockEmptyEvents: typeof mockEvents = [];
```
