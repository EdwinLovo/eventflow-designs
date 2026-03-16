# Data Shape

## Entities

### Organizer
An authenticated user who manages organizations and events. Signs in via Google OAuth. Owns one or more organizations.

### Organization
The top-level tenant — a group or team that runs events (e.g., "Utah Tech Week 2026"). Owned by an organizer. All events, venues, schedule items, attendees, registrations, and agenda items are scoped to an organization.

### Event
A specific event hosted by an organization, with a defined date range, visibility (public/private), and ticket type (free/paid). The main unit attendees register for.

### Venue
A physical location associated with a specific event and organization. Stores the name, address, and coordinates for map display. An event can have multiple venues.

### ScheduleItem
A single session, talk, workshop, or activity within an event. Assigned to a venue and time slot, with optional capacity, track tag, and speaker info. Scoped to both an organization and an event.

### Attendee
A person who registers for events within an organization. Identified by email (unique per organization). Authenticates via a magic link rather than a password.

### Registration
The record of an attendee signing up for a specific event. Tracks payment status and Stripe references for paid events. Scoped to an organization.

### AgendaItem
A session that an attendee has added to their personal agenda via their registration. Represents intent to attend, not a hard reservation. Scoped to an organization.

## Relationships

- Organizer has many Organizations
- Organization belongs to an Organizer
- Organization has many Events
- Organization has many Venues
- Organization has many ScheduleItems
- Organization has many Attendees
- Organization has many Registrations
- Organization has many AgendaItems
- Event belongs to an Organization
- Event has many Venues
- Event has many ScheduleItems
- Event has many Registrations
- Venue belongs to an Organization and an Event
- Venue has many ScheduleItems
- ScheduleItem belongs to an Organization, an Event, and optionally a Venue
- ScheduleItem has many AgendaItems
- Attendee belongs to an Organization
- Attendee has many Registrations
- Registration belongs to an Organization, an Event, and an Attendee
- Registration has many AgendaItems
- AgendaItem belongs to an Organization, a Registration, and a ScheduleItem
