# Event Management Specification

## Overview
The Event Management section is the organizer's primary admin workspace, scoped to the current organization. It starts with an events list and drills into a tabbed event detail view for managing all aspects of a single event. Creating and editing events and sessions both use modal dialogs.

## User Flows

### Events List
- Organizer sees a table of all events in the current organization (name, dates, visibility, ticket type, registration count)
- Organizer clicks "New Event" to open a create event modal
- Organizer clicks a row to drill into that event's detail view
- Organizer clicks the edit icon on a row to open the edit event modal
- Organizer clicks the delete icon on a row to delete an event (with confirmation)

### Event Detail — Tabs
- Event detail page shows the event name and dates in a header, with five tabs: Overview, Schedule, Venues, Registrations, Analytics
- Organizer switches between tabs without leaving the event detail view

### Overview Tab
- Displays event name, description, cover image, dates, visibility (public/private), and ticket type/price
- "Edit Event" button opens the edit modal

### Schedule Tab
- Lists all schedule items in chronological order (title, time range, venue, track tag, speaker)
- "Add Session" button opens the create session modal
- Each row has edit and delete actions
- Modal form: title, description (optional), start time, end time, venue (dropdown), track (optional), capacity (optional), speaker name and title (optional)

### Venues Tab
- Lists all venues for the event (name, address)
- "Add Venue" button opens the create venue modal
- Each row has edit and delete actions
- Modal form: name, address, latitude, longitude

### Registrations Tab
- Table of all registered attendees (name, email, payment status, registration date)
- "Export CSV" button to download the attendee list

### Analytics Tab
- Total registration count
- Simple registrations-over-time chart (line or bar)
- Per-session agenda interest: list of sessions with how many attendees added them to their agenda

## UI Requirements
- Events list uses a table layout with columns: Name, Dates, Visibility, Ticket, Registrations, Actions
- Event detail has a sticky header with event name, date range, and a back-to-events link
- Five tabs on the event detail: Overview, Schedule, Venues, Registrations, Analytics
- Modals for: create/edit event, create/edit schedule item, create/edit venue
- Empty states for events list (no events yet), schedule (no sessions yet), venues (no venues yet), registrations (no registrations yet)
- Public/private and free/paid shown as badges
- Track tags shown as small colored badges on schedule items
- Payment status shown as a badge (pending, completed, failed, free)

## Configuration
- shell: true
