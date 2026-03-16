# Milestone 2: Organizer Login

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** None (standalone page, no shell)

## Goal

Implement the full-screen login page that organizers use to sign in to EventFlow with Google OAuth.

---

## What to Build

A full-screen, centered login card with:
- EventFlow branding (logo + tagline)
- A short list of feature highlights (icons + text)
- A "Continue with Google" button
- Loading and error states

The page has no navigation chrome — it is completely standalone.

---

## Component

### OrganizerLogin

**File:** `sections/organizer-login/components/OrganizerLogin.tsx`

**Props:**
```typescript
interface OrganizerLoginProps {
  data: OrganizerLoginData
  loginState: LoginState           // 'idle' | 'loading' | 'error'
  errorMessage?: string
  onGoogleLogin: () => void
}

interface OrganizerLoginData {
  appName: string
  tagline: string
  features: FeatureHighlight[]
}

interface FeatureHighlight {
  icon: FeatureIcon               // 'calendar' | 'users' | 'chart' | 'ticket'
  title: string
  description: string
}
```

---

## Design

- Full-screen centered layout (`min-h-screen flex items-center justify-center`)
- Subtle dot-grid background pattern (CSS `radial-gradient` or SVG pattern)
- Card with amber top accent bar (3–4px, full width)
- "Continue with Google" button: white bg, Google logo SVG, border, hover shadow
- Loading state: spinner inside button, button disabled
- Error state: red error message shown below the button
- Feature highlights: icon (amber colored) + title + short description, stacked vertically

---

## Acceptance Criteria

- [ ] Page renders full-screen with centered card
- [ ] App name and tagline are displayed
- [ ] Feature highlights list renders correctly (icon + title + description)
- [ ] "Continue with Google" button calls `onGoogleLogin` when clicked
- [ ] Loading state disables the button and shows a spinner
- [ ] Error state shows `errorMessage` in red below the button
- [ ] Light and dark mode both look correct
- [ ] Google button has `rel="noopener"` equivalent security if rendered as a link
