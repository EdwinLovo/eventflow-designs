# Organization Landing Page Specification

## Overview
A public-facing landing page for each organization (e.g., /org/<slug>) where anyone — including unauthenticated visitors — can browse the organization's events and navigate to register or purchase tickets. The page features a full hero area with organization branding and a chronological list of rich event cards.

## User Flows
- Visitor arrives at /org/<slug> and sees the organization hero with logo, name, description, cover banner, and social links
- Visitor scrolls through a chronological list of events (upcoming first, then past)
- Visitor clicks an event card to navigate to the Public Event Page for full details, registration, or ticket purchase
- Visitor can quickly identify free vs paid events and see ticket prices on each card
- Organizer configures which events are visible or hidden on the public landing page (via event management settings)

## UI Requirements
- Full hero section at top: organization cover image/banner, logo, name, description, and social media links
- Rich event cards displaying: event name, date range, location/venue, cover image, short description, free/paid badge, and ticket price (for paid events)
- Events listed chronologically — upcoming events first, past events below
- Past events visually distinguished (e.g., muted/dimmed styling)
- Responsive layout: single column on mobile, card grid on larger screens
- Empty state when the organization has no public events
- Page is publicly accessible — no authentication required

## Configuration
- shell: false
