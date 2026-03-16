# Event Management

## Overview

The Event Management section is the organizer's primary admin workspace. It starts with an events list table and drills into a tabbed event detail view for each event. All create and edit operations use modal dialogs. This section covers the full organizer workflow from creating the first event through managing its venues, schedule, and attendees.

## User Flows

1. Organizer arrives at the Events list — sees all events in a table with name, dates, visibility, ticket type, session count, and registration count
2. Organizer clicks "New Event" to create an event — fills out the modal form and submits
3. Organizer clicks on an event row to drill into Event Detail
4. Organizer navigates tabs: Overview → Schedule → Venues → Registrations → Analytics
5. Organizer adds sessions to the schedule from the Schedule tab
6. Organizer adds venues from the Venues tab
7. Organizer views registrants and exports CSV from the Registrations tab
8. Organizer views analytics (total registrations, trend chart, session interest) from the Analytics tab

## Components Provided

- `EventList` — Table of all events with "New Event" button and empty state
- `EventRow` — Single event table row with hover actions (edit, delete)
- `EventFormModal` — Create/edit event modal with full form
- `EventDetail` — Tabbed event detail view with sticky header and "All events" back link
- `OverviewTab` — Event name, description, and metadata cards
- `ScheduleTab` — Sessions table with inline add/edit session modal
- `VenuesTab` — Venues list with add/edit/delete and inline modal
- `RegistrationsTab` — Attendee registrations table with CSV export
- `AnalyticsTab` — Registration count, bar chart over time, session interest list

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onSelectEvent(id)` | User clicks an event row |
| `onCreateEvent()` | User clicks "New Event" |
| `onEditEvent(id)` | User clicks edit on an event |
| `onDeleteEvent(id)` | User clicks delete on an event |
| `onBackToList()` | User clicks "All events" back link |
| `onTabChange(tab)` | User clicks a tab in event detail |
| `onCreateScheduleItem()` | User clicks "Add Session" |
| `onEditScheduleItem(id)` | User clicks edit on a session |
| `onDeleteScheduleItem(id)` | User clicks delete on a session |
| `onCreateVenue()` | User clicks "Add Venue" |
| `onEditVenue(id)` | User clicks edit on a venue |
| `onDeleteVenue(id)` | User clicks delete on a venue |
| `onExportRegistrations()` | User clicks "Export CSV" |

## Dependencies

- ShadCN UI: `Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogFooter`
- Lucide React: Plus, CalendarX, Pencil, Trash2, ArrowRight, Users, Calendar, Clock, MapPin, Download, TrendingUp, Globe, Lock, Ticket
