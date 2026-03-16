# Venue Map

## Overview

The VenueMap is a reusable embedded component that renders an interactive SVG map showing all venue locations as clickable numbered pins. When a pin is clicked, a popup appears showing the venue name, address, and a "Get directions" link to Google Maps. This component is designed to be embedded inside other sections — the Public Event Page, Attendee Dashboard, and Event Management Venues tab.

## Design Intent

- The current implementation uses an SVG placeholder that calculates relative pin positions from lat/lng coordinates
- In production, replace the `MapPlaceholder` function with a Mapbox GL JS implementation
- Pin colors cycle through amber, blue, emerald, purple, red
- The active pin shows a pulse ring highlight and enlarged glow
- The popup is positioned to stay within the map bounds using CSS `clamp()`

## Usage

```tsx
import { VenueMap } from './components/VenueMap'

<VenueMap
  venues={[
    { id: 'ven-001', name: 'The Beehive', address: '32 W 200 S, Salt Lake City, UT 84101', latitude: 40.7608, longitude: -111.8910 },
    { id: 'ven-002', name: 'Kiln SLC', address: '48 W 300 N, Salt Lake City, UT 84103', latitude: 40.7694, longitude: -111.8954 },
  ]}
  onVenueClick={(venueId) => console.log('Selected:', venueId)}
/>
```

## Integration Points

Replace the static `VenueSection` and `AttendeeVenueSection` map placeholders with the full `VenueMap` component:

1. **Public Event Page** — Replace the `MapPlaceholder` inside `VenueSection`
2. **Attendee Dashboard** — Replace the `MapPlaceholder` inside `AttendeeVenueSection`
3. **Event Management Venues Tab** — Optionally embed below the venue list in `VenuesTab`

## Popup Behavior

- Clicking a pin opens a popup with venue name, address, and directions link
- Clicking the same pin again closes the popup
- Clicking the X button inside the popup closes it
- Clicking anywhere on the map background (not a pin) closes the popup

## Mapbox GL JS Integration

When replacing the SVG placeholder with Mapbox GL JS:

1. Add markers at each venue's lat/lng coordinates
2. On marker click, set the active venue id and show the popup overlay (keep the React-rendered popup as-is — just position it)
3. The `onVenueClick` prop callback should still fire when a pin is clicked

## Dependencies

- Lucide React: X, MapPin, ExternalLink
