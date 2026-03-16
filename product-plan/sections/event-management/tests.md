# Test Specs: Event Management

These test specs are **framework-agnostic**. Adapt them to your testing setup (Jest, Vitest, Playwright, Cypress, React Testing Library, etc.).

## Overview

Event Management is the organizer's admin workspace. Key behaviors to test: events list rendering, CRUD flows for events/sessions/venues, tab navigation, registrations table, analytics rendering, and all empty states.

---

## User Flow Tests

### Flow 1: Create a New Event

**Scenario:** Organizer creates their first event.

**Setup:** `events` = []

**Steps:**
1. Organizer sees the empty state with "No events yet" message
2. Organizer clicks "New Event" button
3. Create Event modal opens
4. Organizer fills in: name="Utah Tech Week 2026", start date, end date, visibility=Public, ticket=Free
5. Organizer clicks "Create event"

**Expected Results:**
- [ ] `onCreateEvent` callback is called when "New Event" is clicked
- [ ] Modal opens with blank form fields
- [ ] "Create event" button is disabled until name and both dates are filled
- [ ] `onSave` is called with correct form data on submit
- [ ] Modal closes after submit

### Flow 2: View Event Detail

**Scenario:** Organizer drills into an event.

**Setup:** `events` = [sampleEvent], `selectedEvent` = null

**Steps:**
1. Organizer clicks on the event row
2. Event detail opens showing the event name and dates in the header
3. Overview tab is active by default

**Expected Results:**
- [ ] `onSelectEvent` is called with the correct event id
- [ ] Event name and date range appear in the detail header
- [ ] Overview tab is active (amber underline)
- [ ] "All events" back link is visible

### Flow 3: Navigate Event Detail Tabs

**Scenario:** Organizer clicks through all five tabs.

**Setup:** `selectedEvent` = sampleEvent, `activeTab` = 'overview'

**Steps:**
1. Organizer clicks "Schedule" tab
2. Organizer clicks "Venues" tab
3. Organizer clicks "Registrations" tab
4. Organizer clicks "Analytics" tab

**Expected Results:**
- [ ] `onTabChange` is called with the correct tab id for each click
- [ ] Active tab is visually indicated (amber underline)

### Flow 4: Add a Session

**Scenario:** Organizer adds a session to the schedule.

**Setup:** `activeTab` = 'schedule', `scheduleItems` = []

**Steps:**
1. Organizer sees "No sessions yet" empty state
2. Organizer clicks "Add Session"
3. Session form modal opens
4. Organizer fills in title, start/end time, selects a venue, adds a track
5. Organizer clicks "Add session"

**Expected Results:**
- [ ] Empty state shows "No sessions yet" message
- [ ] `onAdd` callback is fired when "Add Session" is clicked
- [ ] Session form modal opens
- [ ] "Add session" button is disabled until title is filled
- [ ] Modal closes after submit

### Flow 5: Delete an Event

**Scenario:** Organizer deletes an event from the list.

**Steps:**
1. Organizer hovers over an event row
2. Edit and delete icons appear
3. Organizer clicks the trash icon

**Expected Results:**
- [ ] Delete icon is hidden by default, visible on row hover
- [ ] `onDeleteEvent` is called with the correct event id
- [ ] Row click does NOT trigger when clicking delete icon (event propagation stopped)

### Flow 6: Export Registrations

**Scenario:** Organizer exports the registrations list as CSV.

**Setup:** `activeTab` = 'registrations', `registrations` = [sampleRegistrations]

**Steps:**
1. Organizer sees the registrations table
2. Organizer clicks "Export CSV"

**Expected Results:**
- [ ] `onExportRegistrations` callback is called
- [ ] Registrations count is shown above the table

### Flow 7: Back to Events List

**Scenario:** Organizer returns from event detail to the events list.

**Steps:**
1. Organizer is on the event detail view
2. Organizer clicks "All events" back link

**Expected Results:**
- [ ] `onBackToList` callback is called

---

## Component Rendering Tests

### Events List

- [ ] Table renders with all column headers (Name, Dates, Visibility, Ticket, Sessions, Registrations)
- [ ] Each event row shows name, slug, date range, visibility badge, ticket badge, session count, registration count
- [ ] Public events show a green "Public" badge
- [ ] Private events show a muted "Private" badge
- [ ] Free events show "Free" in the ticket column
- [ ] Paid events show the price (e.g., "$25") in an amber badge
- [ ] "New Event" button is visible in the header

### Events List — Empty State

- [ ] "No events yet" message is shown
- [ ] "Create your first event to get started." subtitle is shown
- [ ] "New Event" CTA button is shown in the empty state

### Event Detail Header

- [ ] Event name is shown in large text
- [ ] Date range is shown below the name with a calendar icon
- [ ] Five tab buttons are visible: Overview, Schedule, Venues, Registrations, Analytics
- [ ] "All events" back link is visible

### Schedule Tab — Empty State

- [ ] "No sessions yet" message is shown
- [ ] Subtitle encourages adding the first session

### Schedule Tab — With Sessions

- [ ] Sessions table renders with columns: Session, Time, Venue, Track
- [ ] Session title and speaker name/title are shown
- [ ] Start and end time are shown with a clock icon
- [ ] Venue name is shown (hidden on small screens)
- [ ] Track badge is shown with correct color (hidden on small screens)

### Venues Tab — Empty State

- [ ] "No venues yet" message is shown
- [ ] Subtitle encourages adding venues

### Venues Tab — With Venues

- [ ] Each venue shows name, address, and coordinates
- [ ] Amber map pin icon is shown for each venue

### Registrations Tab — Empty State

- [ ] "No registrations yet" message is shown

### Registrations Tab — With Registrations

- [ ] Table shows Attendee, Email, Status, Registered columns
- [ ] Paid registrations show a green "Paid" badge
- [ ] Pending registrations show an amber "Pending" badge
- [ ] Failed registrations show a red "Failed" badge
- [ ] Free registrations show a muted "Free" badge

### Analytics Tab

- [ ] Total registrations number is shown in large bold text
- [ ] "Registrations over time" bar chart renders
- [ ] Session interest list shows session title and agenda count
- [ ] Progress bar width reflects relative agenda count

---

## Sample Test Data

```typescript
const sampleEvent = {
  id: "evt-001",
  name: "Utah Tech Week 2026",
  slug: "utah-tech-week-2026",
  description: "Five days of talks, workshops, and networking.",
  startDate: "2026-09-14",
  endDate: "2026-09-18",
  visibility: "public" as const,
  ticketType: "paid" as const,
  ticketPriceCents: 2500,
  createdAt: "2026-03-01T10:00:00Z",
  registrationCount: 142,
  sessionCount: 24,
}

const sampleVenue = {
  id: "ven-001",
  eventId: "evt-001",
  name: "The Beehive",
  address: "32 W 200 S, Salt Lake City, UT 84101",
  latitude: 40.7608,
  longitude: -111.8910,
}

const sampleRegistration = {
  id: "reg-001",
  eventId: "evt-001",
  attendeeName: "Nadia Ferreira",
  attendeeEmail: "nadia@ferreira.dev",
  paymentStatus: "completed" as const,
  registeredAt: "2026-03-02T08:30:00Z",
}
```
