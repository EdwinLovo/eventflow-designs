# Test Specs: Attendee Dashboard

These test specs are **framework-agnostic**. Adapt them to your testing setup (Jest, Vitest, Playwright, Cypress, React Testing Library, etc.).

## Overview

The Attendee Dashboard is the attendee's personal hub for browsing sessions and building their agenda. Key behaviors to test: agenda add/remove, capacity states, agenda filter toggle, and schedule filtering.

---

## User Flow Tests

### Flow 1: Add a Session to Agenda

**Scenario:** Attendee adds an available session to their personal agenda.

**Setup:**
- `agendaItemIds` = []
- One session with `capacityStatus` = 'available', `isFull` = false

**Steps:**
1. Attendee sees the session in the list with an "Add" button
2. Attendee clicks "Add"

**Expected Results:**
- [ ] `onAddToAgenda` is called with the session id
- [ ] Session card background changes to amber tint when added
- [ ] Button changes to "Added" (amber background)

### Flow 2: Remove a Session from Agenda

**Scenario:** Attendee removes a session they previously added.

**Setup:**
- `agendaItemIds` = ['si-001']
- Session 'si-001' in the list

**Steps:**
1. Session shows "Added" button (amber)
2. Attendee hovers the "Added" button
3. Button changes to "Remove" (red)
4. Attendee clicks "Remove"

**Expected Results:**
- [ ] Button changes from "Added" to "Remove" on hover
- [ ] `onRemoveFromAgenda` is called with the session id
- [ ] Session card loses the amber tint styling

### Flow 3: View My Agenda Filter

**Scenario:** Attendee switches to "My agenda" to see only their sessions.

**Setup:**
- 5 total sessions, `agendaItemIds` = ['si-001', 'si-003']

**Steps:**
1. Attendee clicks "My agenda" toggle

**Expected Results:**
- [ ] `onAgendaFilterChange` is called with 'my-agenda'
- [ ] Only the 2 agenda sessions are visible
- [ ] Agenda count badge shows "2" on the "My agenda" button

### Flow 4: Empty Agenda State

**Scenario:** Attendee switches to "My agenda" with nothing added.

**Setup:**
- `agendaItemIds` = [], `agendaFilter` = 'my-agenda'

**Expected Results:**
- [ ] Empty state message is shown
- [ ] Message instructs user to switch to "All sessions" to add items

### Flow 5: Full Session

**Scenario:** A session is completely full.

**Setup:**
- Session has `isFull` = true, `capacityStatus` = 'full'
- Session is NOT in the attendee's agenda

**Expected Results:**
- [ ] Session shows a red "Full" capacity badge
- [ ] "Add" button is replaced with a disabled "Full" button
- [ ] Button cannot be clicked

### Flow 6: Limited Capacity Session

**Scenario:** A session has limited spots remaining.

**Setup:**
- Session has `capacityStatus` = 'limited', `spotsRemaining` = 6

**Expected Results:**
- [ ] Session shows an amber "6 spots left" capacity badge
- [ ] "Add" button is still active and functional

---

## Component Rendering Tests

### Page Structure

- [ ] Sticky header shows the event name
- [ ] Hero section renders with event name and attendee info
- [ ] "All sessions" / "My agenda" toggle is visible
- [ ] Day, venue, and track filter dropdowns are visible
- [ ] List/grid view toggle is visible
- [ ] Venue section renders below the schedule

### Attendee Header

- [ ] Event name is shown in large white text over the hero background
- [ ] Event date range badge is visible
- [ ] Attendee name is shown in the bottom-right of the hero
- [ ] Attendee email is shown below the name
- [ ] Attendee initials appear in the amber avatar circle

### Attendee Header — No Cover Image

- [ ] Dark gradient background renders
- [ ] EventFlow mark is visible in the bottom-right corner

### Session Card — Default State

- [ ] Session title is shown in bold
- [ ] Speaker name and title are shown if present
- [ ] Venue name is shown with a map pin icon
- [ ] Track badge is shown if present
- [ ] "Add" button is visible for non-full sessions
- [ ] Start and end times are shown

### Session Card — In Agenda

- [ ] Card has amber background tint
- [ ] Card has amber border
- [ ] Button shows "Added" with amber background

### My Agenda Count Badge

- [ ] Badge is hidden when `agendaItemIds` is empty
- [ ] Badge shows the correct count when sessions are added
- [ ] Badge uses amber background when "My agenda" is active

### Venue Section

- [ ] Numbered venue cards show venue name and address
- [ ] Colors cycle through amber, blue, emerald for venue numbers
- [ ] Map placeholder SVG is visible
- [ ] Section is hidden when `venues` is empty

---

## Sample Test Data

```typescript
const sampleAttendee = {
  id: "att-001",
  name: "Jordan Lehi",
  email: "jordan@meridianstudio.co",
}

const sampleEvent = {
  id: "evt-001",
  name: "Utah Tech Week 2026",
  slug: "utah-tech-week-2026",
  description: "Five days of talks and networking.",
  coverImageUrl: null,
  startDate: "2026-09-14",
  endDate: "2026-09-18",
}

const availableSession = {
  id: "si-001",
  venueId: "ven-001",
  venueName: "The Beehive",
  title: "Opening Keynote",
  startTime: "2026-09-14T09:00:00Z",
  endTime: "2026-09-14T10:00:00Z",
  track: "Keynote",
  capacity: 200,
  spotsRemaining: 200,
  isFull: false,
  capacityStatus: "available" as const,
}

const fullSession = {
  ...availableSession,
  id: "si-004",
  title: "Evening Networking Reception",
  spotsRemaining: 0,
  isFull: true,
  capacityStatus: "full" as const,
}

const limitedSession = {
  ...availableSession,
  id: "si-002",
  title: "AI in Production",
  capacity: 80,
  spotsRemaining: 6,
  isFull: false,
  capacityStatus: "limited" as const,
}
```
