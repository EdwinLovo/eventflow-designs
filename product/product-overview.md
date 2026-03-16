# EventFlow

## Description
EventFlow is a multi-tenant event management platform where organizers create events with complex schedules and multiple venues, attendees register and build personal agendas, and everyone gets a unified schedule view and venue map — purpose-built for tech weeks, conference series, and community event programs.

## Problems & Solutions

### Problem 1: Unreadable Event Schedules
EventFlow provides a filterable schedule view grouped by day, venue, and track — plus a personal agenda feature so attendees can mark the sessions they plan to attend and see a clean, filtered view of their own day.

### Problem 2: Scattered Venue Information
EventFlow includes an interactive venue map with pins for every location. Attendees click any pin to see the venue name and address, eliminating the need to Google each venue separately.

### Problem 3: Fragmented Registration
EventFlow handles both free and paid event registration in a single flow — attendees enter their name and email, complete Stripe Checkout if required, and receive a magic link to their personal dashboard. No accounts, no passwords.

### Problem 4: Organizers Lack Attendance Visibility
EventFlow gives organizers a dashboard showing total registrations, per-session agenda counts (how many attendees added each session), and a downloadable CSV attendee list — so they can anticipate demand and plan accordingly.

## Key Features
- Organization and multi-event management with public/private visibility and free/paid ticket types
- Venue management with addresses and coordinates for map rendering
- Schedule builder with sessions, time slots, venue assignments, capacity limits, and track tags
- Public event page with shareable URL, full schedule, and registration flow (Stripe Checkout for paid events)
- Passwordless attendee authentication via email magic link
- Personal agenda builder — attendees add and remove sessions, see capacity warnings, and filter to their agenda
- Filterable schedule view by day, venue, and track
- Interactive venue map (Mapbox GL JS or Leaflet + OpenStreetMap)
- Organizer dashboard with registration counts, per-session interest, and CSV export
