# Public Event Page

## Overview

The public event page is a standalone, shareable page that visitors land on to learn about the event and register. It includes a hero section with cover image or gradient, event metadata, a filterable schedule, a venue section with map, and a registration modal. This page renders without the app shell.

## User Flows

1. Visitor lands on the public event URL
2. Visitor reads the event name, dates, ticket price, and description in the hero section
3. Visitor browses the schedule — filters by day, venue, or track, and toggles between list and grid views
4. Visitor views the venue section with numbered venue cards and an SVG map placeholder
5. Visitor clicks "Register" (in header or hero) — the registration modal opens
6. Visitor enters their name and email and submits
7. **Free event:** Registration completes — success state shown in modal
8. **Paid event:** Stripe Checkout is initiated — success state shown after payment
9. If already registered, the modal shows an "Already registered" state with a message to check email

## Design Decisions

- Sticky top header with Register button ensures the CTA is always accessible while scrolling
- Hero section shows a cover image if available, otherwise a dark gradient with the EventFlow mark
- Schedule filters (day, venue, track) are inline selects — no modal needed
- Grid view shows a venue-by-venue schedule matrix for multi-venue events
- Registration modal resets the name/email fields each time it opens
- Loading state during submission disables the form and shows a spinner on the button

## Components Provided

- `PublicEventPage` — Full page layout composing all sections
- `EventHero` — Cover image/gradient + event name, metadata badges, and Register button
- `ScheduleSection` — Filterable schedule with list and grid views
- `VenueSection` — Numbered venue cards and map placeholder
- `RegistrationModal` — Multi-state registration dialog (idle, loading, success, already-registered)

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onRegister()` | User clicks Register button |
| `onSubmitRegistration(data)` | User submits the registration form |
| `onCloseRegistrationModal()` | User dismisses the modal |
| `onScheduleViewChange(view)` | User toggles between list and grid views |

## Dependencies

- ShadCN UI: `Button`, `Badge`, `Separator`, `Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogFooter`, `Input`, `Label`
- Lucide React: Zap, Calendar, Ticket, Globe, Clock, MapPin, List, LayoutGrid, CheckCircle2, Mail
