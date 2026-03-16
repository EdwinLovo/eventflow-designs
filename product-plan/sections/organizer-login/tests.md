# Test Specs: Organizer Login

These test specs are **framework-agnostic**. Adapt them to your testing setup (Jest, Vitest, Playwright, Cypress, React Testing Library, etc.).

## Overview

The Organizer Login page authenticates organizers via Google OAuth. Key behaviors to test: rendering the form, handling loading state, showing errors, and the Google sign-in callback.

---

## User Flow Tests

### Flow 1: Successful Google Sign-In

**Scenario:** Organizer clicks "Continue with Google" and is authenticated successfully.

**Setup:**
- `isLoading` = false
- `error` = null

**Steps:**
1. User navigates to the login page
2. User sees the EventFlow logo and "Continue with Google" button
3. User clicks "Continue with Google"

**Expected Results:**
- [ ] `onGoogleSignIn` callback is called
- [ ] Loading state appears (spinner icon, button disabled)

### Flow 2: Authentication Error

**Scenario:** Google OAuth fails and an error message is displayed.

**Setup:**
- `isLoading` = false
- `error` = "Authentication failed. Please try again."

**Expected Results:**
- [ ] Error message is visible below the button
- [ ] Error text matches: "Authentication failed. Please try again."
- [ ] Button remains functional (not disabled)

---

## Component Rendering Tests

### Default State

- [ ] EventFlow logo and wordmark are visible
- [ ] Tagline text is visible
- [ ] All 3 feature highlights render with icons
- [ ] "For event organizers only" notice is visible
- [ ] "Continue with Google" button is visible and enabled
- [ ] No error message is shown

### Loading State (`isLoading: true`)

- [ ] Button shows spinner instead of Google logo
- [ ] Button text changes to loading label
- [ ] Button is disabled (not clickable)

### Error State (`error: "Some error"`)

- [ ] Error alert is visible below the button
- [ ] Error text matches the `error` prop value

---

## Accessibility Checks

- [ ] Button has a clear accessible label
- [ ] Error message is visible and readable
- [ ] Page is keyboard-navigable (Tab reaches button, Enter triggers click)

---

## Sample Test Data

```typescript
const mockLoginData = {
  tagline: "Run your event. Not your inbox.",
  description: "EventFlow gives organizers a single place to manage multi-venue schedules, track registrations, and let attendees build their own agendas.",
  features: [
    { icon: "calendar" as const, title: "Multi-day schedules", description: "Build and publish complex schedules across multiple venues and tracks." },
    { icon: "map-pin" as const, title: "Venue map", description: "Show attendees exactly where to go with an interactive map." },
    { icon: "bar-chart" as const, title: "Live registration insights", description: "See who's registered and which sessions are filling up." },
  ],
  organizerNotice: "This portal is for event organizers only. Looking to register as an attendee? Check your confirmation email for your personal link.",
  states: {
    idle: { buttonLabel: "Continue with Google" },
    loading: { buttonLabel: "Signing in..." },
    error: { message: "Something went wrong. Please try again or contact support if the issue persists." },
  },
}
```
