# Venue Map Specification

## Overview
A reusable embedded map component that renders all event venues as clickable pins. Clicking a pin opens a popup with the venue name, address, and a "Get directions" link to Google Maps. It is used in three contexts: the public event page, the attendee dashboard, and the organizer's event management detail view.

## User Flows
- User sees a map centered on all event venues with one pin per venue
- User clicks a venue pin — a popup appears with the venue name, address, and a "Get directions" link
- "Get directions" opens Google Maps in a new tab with the venue address pre-filled
- User clicks elsewhere on the map or clicks a close button to dismiss the popup
- If only one venue exists, the map centers and zooms to that single pin

## UI Requirements
- Rendered as an embedded block (not a full-screen page) — fills the width of its container
- Mapbox GL JS handles map rendering in production; SVG placeholder used in screen designs
- Each venue is represented by a styled pin/marker
- Clicking a pin shows a popup with: venue name, address, "Get directions" external link
- Popup has an X close button
- Map auto-fits its bounds to show all venue pins on load
- No filter controls — minimal UI, just map and pins
- Responsive: fixed height (e.g., 360px on mobile, 440px on desktop)

## Configuration
- shell: false
