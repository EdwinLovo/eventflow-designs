# Test Specs: Venue Map

These test specs are **framework-agnostic**. Adapt them to your testing setup (Jest, Vitest, Playwright, Cypress, React Testing Library, etc.).

## Overview

The VenueMap is a reusable embedded component. Key behaviors to test: pin rendering, popup show/hide on click, popup content accuracy, directions link, and dismiss behaviors.

---

## User Flow Tests

### Flow 1: Click a Venue Pin

**Scenario:** User clicks a venue pin to see its details.

**Setup:** 3 venues provided

**Steps:**
1. User sees the map with numbered pins for each venue
2. User clicks pin #1 ("The Beehive")

**Expected Results:**
- [ ] `onVenueClick` is called with the venue id ('ven-001')
- [ ] Popup appears with "The Beehive" as the title
- [ ] Address "32 W 200 S, Salt Lake City, UT 84101" is shown in the popup
- [ ] "Get directions" link is visible in the popup
- [ ] Active pin shows a pulse ring highlight

### Flow 2: Dismiss Popup with X Button

**Scenario:** User closes the popup using the X button.

**Setup:** A popup is open for "The Beehive"

**Steps:**
1. User clicks the X button inside the popup

**Expected Results:**
- [ ] Popup disappears
- [ ] Pin returns to its default (non-active) state

### Flow 3: Dismiss Popup by Clicking Background

**Scenario:** User clicks the map background to dismiss the popup.

**Setup:** A popup is open

**Steps:**
1. User clicks anywhere on the map that is not a pin or popup

**Expected Results:**
- [ ] Popup disappears
- [ ] Active pin deactivates

### Flow 4: Toggle Same Pin

**Scenario:** User clicks an already-active pin to close its popup.

**Setup:** Pin 1 is active with popup showing

**Steps:**
1. User clicks pin #1 again

**Expected Results:**
- [ ] Popup closes
- [ ] Pin returns to default state

### Flow 5: Get Directions Link

**Scenario:** User clicks the "Get directions" link.

**Setup:** Popup is open for "The Beehive" at "32 W 200 S, Salt Lake City, UT 84101"

**Expected Results:**
- [ ] Link opens in a new tab (`target="_blank"`)
- [ ] URL contains Google Maps directions URL with the venue address as destination
- [ ] URL format: `https://www.google.com/maps/dir/?api=1&destination=32+W+200+S%2C+Salt+Lake+City%2C+UT+84101`

### Flow 6: Switch Between Pins

**Scenario:** User clicks a second pin while another is active.

**Setup:** Pin 1 is active

**Steps:**
1. User clicks pin #2

**Expected Results:**
- [ ] Pin 1 deactivates
- [ ] Pin 2 activates with its popup showing
- [ ] Popup shows the correct data for pin 2

---

## Component Rendering Tests

### Default State (No Active Pin)

- [ ] Map container renders with correct height
- [ ] All venue pins are visible as numbered circles
- [ ] Pin numbers match the order of the venues array (1-based)
- [ ] No popup is visible
- [ ] Attribution text is visible

### With Venues

- [ ] One pin renders per venue
- [ ] Pin colors cycle: amber for pin 1, blue for pin 2, emerald for pin 3
- [ ] Pin labels show venue name (truncated to 15 chars if needed)
- [ ] Connection lines are drawn between consecutive venue pins

### Empty State

- [ ] Component renders nothing (returns null) when `venues` is an empty array

### Popup Content

- [ ] Venue name is shown in bold
- [ ] Address is shown with a map pin icon
- [ ] "Get directions" link is shown with an external link icon
- [ ] X close button is in the top-right of the popup

---

## Accessibility Checks

- [ ] SVG has `aria-label="Venue map"`
- [ ] Close button has `aria-label="Close"`
- [ ] "Get directions" link has `rel="noopener noreferrer"`

---

## Sample Test Data

```typescript
const sampleVenues = [
  {
    id: "ven-001",
    name: "The Beehive",
    address: "32 W 200 S, Salt Lake City, UT 84101",
    latitude: 40.7608,
    longitude: -111.8910,
  },
  {
    id: "ven-002",
    name: "Kiln SLC",
    address: "48 W 300 N, Salt Lake City, UT 84103",
    latitude: 40.7694,
    longitude: -111.8954,
  },
  {
    id: "ven-003",
    name: "Utah State Capitol Rotunda",
    address: "350 N State St, Salt Lake City, UT 84114",
    latitude: 40.7773,
    longitude: -111.8885,
  },
]
```
