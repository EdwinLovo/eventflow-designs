# Test Specs: Public Event Page

These test specs are **framework-agnostic**. Adapt them to your testing setup (Jest, Vitest, Playwright, Cypress, React Testing Library, etc.).

## Overview

The Public Event Page is the visitor-facing event landing page. Key behaviors to test: page rendering, schedule filtering, view toggling, registration modal states, and form validation.

---

## User Flow Tests

### Flow 1: Free Event Registration

**Scenario:** Visitor registers for a free event.

**Setup:** `registrationState` = 'idle', event.ticketType = 'free'

**Steps:**
1. Visitor clicks "Register — Free" button
2. Registration modal opens
3. Visitor enters name and email
4. Visitor clicks "Register — Free" submit button

**Expected Results:**
- [ ] `onRegister` callback is called when Register button is clicked
- [ ] Modal opens with the correct title
- [ ] Submit button shows "Register — Free" label for free events
- [ ] `onSubmitRegistration` is called with `{ name, email }` on submit
- [ ] Submit button is disabled until both name and a valid email are entered

### Flow 2: Paid Event Registration

**Scenario:** Visitor registers for a paid event.

**Setup:** event.ticketType = 'paid', event.ticketPriceCents = 2500

**Steps:**
1. Visitor clicks Register button
2. Modal opens

**Expected Results:**
- [ ] Hero button shows "Register — $25"
- [ ] Modal shows the ticket price ($25) below the title
- [ ] Submit button label shows the paid version: "Register — $25"

### Flow 3: Registration Success

**Scenario:** Registration succeeds.

**Setup:** `registrationState` = 'success'

**Expected Results:**
- [ ] Success state is shown with a green checkmark icon
- [ ] Success title and message are visible
- [ ] "Got it" CTA button is visible and dismisses the modal

### Flow 4: Already Registered

**Scenario:** Visitor tries to register with an already-registered email.

**Setup:** `registrationState` = 'already-registered'

**Expected Results:**
- [ ] "Already registered" state is shown with an amber mail icon
- [ ] Title and message match the `alreadyRegistered` modal state
- [ ] CTA button dismisses the modal

### Flow 5: Filter Schedule by Day

**Scenario:** Visitor filters the schedule to a specific day.

**Setup:** scheduleItems across multiple days

**Steps:**
1. Visitor selects a specific day from the day filter dropdown

**Expected Results:**
- [ ] Only sessions from the selected day are shown
- [ ] Sessions from other days are hidden

### Flow 6: Toggle Schedule View

**Scenario:** Visitor switches from list to grid view.

**Steps:**
1. Visitor clicks the grid view icon

**Expected Results:**
- [ ] `onScheduleViewChange` is called with 'grid'
- [ ] Grid view renders with venue columns

---

## Component Rendering Tests

### Page Structure

- [ ] EventFlow logo and "Register" button appear in the sticky header
- [ ] Event hero section renders with event name
- [ ] Schedule section renders with "Schedule" heading
- [ ] Venues section renders with "Venues" heading (when venues exist)
- [ ] Footer shows "Powered by EventFlow" and event name

### Event Hero

- [ ] Event name is shown in large heading text
- [ ] Date range badge is visible
- [ ] Visibility badge shows "Public event" or "Private event"
- [ ] Ticket badge shows price for paid events, "Free" for free events
- [ ] Event description is shown below the metadata
- [ ] Register button is visible

### Event Hero — No Cover Image

- [ ] Dark gradient background is shown
- [ ] EventFlow mark is visible inside the gradient

### Schedule — List View

- [ ] Sessions are grouped by day with day header badges
- [ ] Each session shows: title, speaker, venue, track badge, start/end time
- [ ] Track badges use the correct color mapping

### Schedule — Filter: No Matches

- [ ] "No sessions match the current filters." message is shown when no sessions pass filters

### Registration Modal — Loading State

- [ ] Submit button shows a spinner and is disabled
- [ ] Name and email inputs are disabled during loading

### Venues Section

- [ ] Numbered venue cards show venue name and address
- [ ] Map placeholder SVG is visible
- [ ] Section is hidden when `venues` array is empty

---

## Accessibility Checks

- [ ] Register button has an accessible label
- [ ] Modal has a dialog role and title
- [ ] Form inputs have associated labels
- [ ] Modal can be dismissed with Escape key

---

## Sample Test Data

```typescript
const sampleEvent = {
  id: "evt-001",
  name: "Utah Tech Week 2026",
  slug: "utah-tech-week-2026",
  description: "Five days of talks and networking.",
  coverImageUrl: null,
  startDate: "2026-09-14",
  endDate: "2026-09-18",
  visibility: "public" as const,
  ticketType: "paid" as const,
  ticketPriceCents: 2500,
}

const sampleRegistrationModal = {
  states: {
    idle: { title: "Register for Utah Tech Week 2026", submitLabel: "Register — Free", submitLabelPaid: "Register — $25" },
    loading: { submitLabel: "Registering…" },
    success: { title: "You're registered!", message: "Check your email for your personal link.", ctaLabel: "Got it" },
    alreadyRegistered: { title: "Already registered", message: "Check your inbox for your personal link.", ctaLabel: "Close" },
  },
}
```
