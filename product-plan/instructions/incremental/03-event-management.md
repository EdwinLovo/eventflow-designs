# Milestone 3: Event Management

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell)

## Goal

Implement the authenticated event management section where organizers create, view, and manage their events. This section lives inside the shell.

---

## What to Build

A two-view section:

1. **Event List** — table of all events for the active org with a "New Event" button
2. **Event Detail** — tabbed detail view for a single event

---

## Components

### EventList

Renders a table of events. Each row shows: title, dates, visibility badge, ticket type badge, registration count. Row hover reveals Edit and Delete actions.

Empty state: centered illustration + "No events yet" message + "Create your first event" button.

**Key callbacks:** `onEventClick(eventId)`, `onNewEvent()`, `onEditEvent(eventId)`, `onDeleteEvent(eventId)`

### EventRow

A single row in the events table. Handles hover state to show action buttons.

### EventFormModal

ShadCN Dialog for creating or editing an event.

Fields:
- Title (text input)
- Description (textarea)
- Start date + End date (date pickers)
- Visibility: Public / Private (segmented toggle)
- Ticket type: Free / Paid (segmented toggle)
- Ticket price (number input, shown only when Paid is selected)
- Max capacity (number input, optional)

**Key callbacks:** `onSave(eventData)`, `onClose()`

### EventDetail

Sticky header showing: back arrow, event title, status badge, Edit button.

Tab bar with 5 tabs:
- **Overview** — event metadata (dates, visibility, ticket type, capacity)
- **Schedule** — sessions list + add/edit sessions
- **Venues** — venues list + add/edit venues
- **Registrations** — registrations table + CSV export
- **Analytics** — registration count stat + session interest chart

### OverviewTab

Shows event metadata as labeled info cards: start/end dates, visibility, ticket type, capacity used/max.

### ScheduleTab

Table of schedule sessions. Each row: title, start time, end time, venue, track color chip, speaker name. "Add session" button opens `SessionFormModal`.

`SessionFormModal` fields: title, description, start time, end time, venue (select), track (select), speaker name.

### VenuesTab

List of venues. Each card: name, address, capacity. "Add venue" button opens `VenueFormModal`.

`VenueFormModal` fields: name, address, capacity (number), latitude, longitude.

### RegistrationsTab

Table of registrations: attendee name, email, registration date, payment status badge (paid/free/pending/refunded), ticket count. CSV export button in the header.

### AnalyticsTab

- Total registrations stat (large number + label)
- Session interest list: each session shows name + progress bar filled to `(interested / totalRegistrations) * 100%`

---

## Types Reference

```typescript
type Visibility = 'public' | 'private'
type TicketType = 'free' | 'paid'
type PaymentStatus = 'paid' | 'free' | 'pending' | 'refunded'
type EventDetailTab = 'overview' | 'schedule' | 'venues' | 'registrations' | 'analytics'
```

See `sections/event-management/types.ts` for full interfaces.

---

## Design Notes

- Track color chips use a fixed palette: amber, blue, emerald, purple, rose (cycling by index)
- Payment status badges use semantic colors: paid=green, free=zinc, pending=amber, refunded=red
- Visibility badge: public=emerald, private=zinc
- Ticket type badge: free=zinc, paid=amber

---

## Acceptance Criteria

- [ ] Event list renders all events with correct metadata
- [ ] Empty state shows when no events exist
- [ ] "New Event" button opens the create modal
- [ ] Event row hover reveals Edit and Delete buttons
- [ ] EventFormModal pre-fills data when editing
- [ ] Ticket price field appears only when "Paid" is selected
- [ ] Clicking an event row navigates to EventDetail
- [ ] Back arrow in EventDetail returns to the list
- [ ] All 5 tabs render their correct content
- [ ] Session form modal opens from ScheduleTab
- [ ] Venue form modal opens from VenuesTab
- [ ] CSV export button is visible in RegistrationsTab
- [ ] Analytics tab shows registration count and session interest bars
- [ ] Light and dark mode both look correct
