# Attendee Dashboard

## Overview

The Attendee Dashboard is a personal hub that registered attendees access via a magic link in their confirmation email. It shows the event banner with the attendee's name and email, the full browsable schedule, and tools for building a personal agenda. This page renders without the app shell.

## User Flows

1. Attendee opens the magic link from their confirmation email
2. Attendee sees the event hero with their name and avatar overlay
3. Attendee browses all sessions with "All sessions" toggle active
4. Attendee clicks "Add" on a session — it becomes highlighted (amber tint) and the agenda count increments
5. Attendee switches to "My agenda" to see only their added sessions
6. Attendee hovers an added session's button — it changes to "Remove" in red
7. Attendee clicks "Remove" to take a session off their agenda
8. For full sessions (isFull: true), the button is disabled and shows "Full"
9. Attendee scrolls down to see the venue section and map

## Design Decisions

- Session cards highlight with an amber tint when the session is in the attendee's agenda
- The "Added" button changes to red "Remove" on hover for clear affordance
- "Full" sessions show a disabled button so attendees know they cannot register
- "Limited" capacity (≤10% spots remaining) shows a warning badge with spot count
- Agenda count badge on "My agenda" tab shows the number of added sessions
- Empty "My agenda" state prompts the user to switch to "All sessions" and add items

## Components Provided

- `AttendeeDashboard` — Full page layout composing the header, schedule, and venue section
- `AttendeeHeader` — Hero with event cover/gradient and attendee identity overlay
- `AttendeeSchedule` — Filterable schedule with all/my-agenda toggle, add/remove buttons, and capacity badges
- `AttendeeVenueSection` — Numbered venue cards and map placeholder

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onAddToAgenda(sessionId)` | Attendee clicks "Add" on a session |
| `onRemoveFromAgenda(sessionId)` | Attendee clicks "Remove" on an agenda session |
| `onScheduleViewChange(view)` | Attendee toggles list/grid view |
| `onAgendaFilterChange(filter)` | Attendee switches All sessions / My agenda |

## Dependencies

- ShadCN UI: `Button`, `Badge`, `Separator`
- Lucide React: Clock, MapPin, List, LayoutGrid, Plus, Check, Calendar, Zap
