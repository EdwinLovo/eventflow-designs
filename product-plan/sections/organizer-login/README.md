# Organizer Login

## Overview

Standalone full-screen sign-in page for organizers to authenticate via Google OAuth. The page is centered around a single card with the EventFlow logo, a short tagline, feature highlights, an organizer-only notice, and a "Continue with Google" button. Attendees do not use this screen.

## User Flows

1. Organizer lands on the login page (unauthenticated redirect or direct visit)
2. Organizer reads the tagline and feature highlights to confirm they're in the right place
3. Organizer clicks "Continue with Google" and is redirected to Google OAuth
4. On successful authentication, organizer is redirected to the main app (events list)
5. On authentication failure, an inline error message is shown below the button

## Design Decisions

- Amber accent bar at the top of the card signals EventFlow branding
- Dot-grid background adds subtle texture without distraction
- Loading state spins a loader icon on the button to indicate progress
- Error state uses a destructive-colored inline alert (not a toast)

## Components Provided

- `OrganizerLogin` — Full-screen login page component

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onGoogleSignIn` | User clicks "Continue with Google" |

## Dependencies

- Lucide React: Calendar, MapPin, BarChart2, Zap, AlertCircle, Loader2
