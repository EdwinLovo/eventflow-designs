# Public Event Page Specification

## Overview
A standalone public-facing page for a single event, accessible via shareable URL. Visitors can browse event details, explore the full schedule, see all venues on a map, and register with just their name and email. The page works for both free and paid events, though the Stripe payment flow is out of scope for this design pass.

## User Flows

### Landing
- Visitor arrives at the event page URL
- Sees the event hero: cover image (or fallback), event name, date range, and a prominent Register button
- Reads the event description below the hero

### Schedule Browsing
- Visitor sees the full schedule in a day-grouped list view by default
- Visitor can toggle to a grid/timeline view
- Visitor can filter sessions by day, venue, and/or track tag
- Each session shows title, time, venue name, track badge, and speaker (if set)

### Venue Map
- Below the schedule, a venue section shows all venues with names and addresses
- An embedded map displays all venues as pins
- Clicking a pin shows the venue name and address in a tooltip

### Registration
- Visitor clicks "Register" — a modal dialog opens
- Modal shows event name, ticket type (free or paid), and a form with name + email fields
- On submit: free events show a success confirmation state within the modal
- If the email is already registered, show a friendly "You're already registered" state instead of an error

## UI Requirements
- Standalone page (no app shell) — full-width layout with a max-width content container
- Hero section: event name, date range, visibility badge, ticket type/price badge, Register CTA button
- Cover image with fallback gradient when no image is set
- Schedule has a list/grid toggle; list view is default
- List view: sessions grouped by day header, sorted chronologically
- Grid view: sessions arranged in a time-based grid with venue columns
- Filter bar: filter by day (tabs or dropdown), venue (dropdown), track (dropdown)
- Track tags shown as colored badges on each session
- Venue section: list of venue cards with name and address, followed by embedded map
- Registration modal: name field, email field, submit button
- Registration modal states: idle (form), loading (submitting), success (confirmation), already-registered
- Light and dark mode support

## Configuration
- shell: false
