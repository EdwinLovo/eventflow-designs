# Organization Landing Page

## Overview

A public-facing landing page for each organization (e.g., /org/<slug>) where anyone — including unauthenticated visitors — can browse the organization's events and navigate to register or purchase tickets. The page features a full hero area with organization branding and a chronological list of rich event cards.

## User Flows

- Visitor arrives at /org/<slug> and sees the organization hero with logo, name, description, cover banner, and social links
- Visitor scrolls through a chronological list of events (upcoming first, then past)
- Visitor clicks an event card to navigate to the Public Event Page for full details, registration, or ticket purchase
- Visitor can quickly identify free vs paid events and see ticket prices on each card

## Design Decisions

- Standalone page (no app shell) — publicly accessible without authentication
- Full hero with cover image/banner, org logo (with initial fallback), name, description, social links
- Rich event cards with cover images, free/paid pricing badges, date + venue metadata
- Upcoming/past event sections separated by a divider, past events dimmed to 60% opacity with grayscale images
- Responsive grid: 1 column mobile, 2 columns tablet, 3 columns desktop
- Empty state for organizations with no public events
- Consistent EventFlow branded header and footer

## Data Shapes

**Entities:** PublicOrganization, OrganizationEvent, SocialLink

**From global entities:** Organization (simplified for public view), Event (subset of fields)

## Components Provided

- `OrganizationLandingPage` — Main page component with header, hero, event grid, and footer
- `OrgHero` — Hero section with cover image, org logo, name, description, and social links
- `EventCard` — Rich event card with cover image, ticket badge, dates, venue, and description

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onEventClick` | Visitor clicks an event card to view details |
