# Organizer Login Specification

## Overview
Standalone full-screen sign-in page for organizers to authenticate via Google OAuth. The page is centered around a single card with the EventFlow logo, a short tagline, 2-3 feature highlights, an organizer-only notice, and a "Continue with Google" button. Attendees do not use this screen.

## User Flows
- Organizer lands on the login page (unauthenticated redirect or direct visit)
- Organizer reads the tagline and feature highlights to confirm they're in the right place
- Organizer clicks "Continue with Google" and is redirected to Google OAuth
- On successful authentication, organizer is redirected to the main app (events list)
- On authentication failure, an inline error message is shown below the button

## UI Requirements
- Full-screen centered layout with the login card vertically and horizontally centered
- EventFlow logo mark (amber) + wordmark at the top of the card
- Short product tagline below the logo
- 2-3 feature highlight items with icons (e.g., calendar, map pin, chart)
- Small "For event organizers only" notice above the Google button
- "Continue with Google" button with Google logo icon
- Loading state on the button while OAuth redirect is in progress
- Inline error message below the button if authentication fails
- Light and dark mode support

## Configuration
- shell: false
