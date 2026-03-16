# Milestone 6: Venue Map

> **Provide alongside:** `product-overview.md`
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
