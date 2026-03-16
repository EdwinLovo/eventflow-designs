# Attendee Dashboard Specification

## Overview
A standalone, single-event dashboard accessed via a personal magic link sent after registration. Attendees can browse the full event schedule, add or remove sessions from their personal agenda, see capacity warnings, and view venue locations — all scoped to one event.

## User Flows

### Landing
- Attendee arrives via magic link and lands on their personal dashboard
- Sees the event name, dates, and a welcome message with their name

### Schedule Browsing
- Browses the full schedule in list view (default) or grid view
- Filters sessions by day, venue, or track
- Toggles between "All sessions" and "My agenda" to see only their saved sessions

### Building a Personal Agenda
- Clicks "Add" on any available session to add it to their agenda
- Button changes to "Added" with a click-to-remove interaction
- Sessions with limited spots show a capacity warning ("5 spots left")
- Sessions that are full show "Full" and the add button is disabled — no waitlist

### Venue Map
- Scrolls to the Venues section to see all event venues with names and addresses
- Map displays venue pins (SVG placeholder, Mapbox GL JS in production)

## UI Requirements
- Standalone page (no app shell) — max-width content container
- Page header: event name, dates, attendee's name as a personal greeting
- "All sessions" / "My agenda" toggle to filter the schedule
- Schedule list/grid toggle and day/venue/track filter dropdowns
- Session cards: title, time range, speaker, venue, track badge, capacity status badge, add/remove button
- Capacity status: amber "X spots left" badge when limited (≤10% remaining), red "Full" badge when at capacity with add button disabled
- Venue section with venue cards and embedded map placeholder
- Light and dark mode support

## Configuration
- shell: false
