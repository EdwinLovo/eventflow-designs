# Application Shell Specification

## Overview
The EventFlow organizer shell wraps all admin-facing sections with a fixed sidebar layout. The sidebar is organized around the current organization context — showing the active org at the top and all org-scoped navigation below it. If no organization exists yet, the sidebar shows an empty state prompting the organizer to create one. The shell is not shown on the login screen.

## Navigation Structure
**Organization header (top of sidebar):**
- Organization name and slug
- Small org avatar (initials fallback)
- Dropdown to switch organizations or create a new one (if organizer has multiple orgs)

**Nav items (below org header, org-scoped):**
- **Events** → /events (Calendar icon) — list of all events in this org
- **Analytics** → /dashboard (BarChart2 icon) — org-level registration stats and reports

**Empty state (when no org exists):**
- Illustration or icon
- "No organization yet" message
- "Create Organization" CTA button

## User Menu
Located at the bottom of the sidebar. Contains:
- User avatar (initials fallback, amber accent)
- User display name and email (truncated)
- Dark/light theme toggle button
- Logout button

## Layout Pattern
Fixed sidebar (240px wide) on the left. Content area fills the remaining width with its own scroll context. The sidebar does not scroll — only the content area scrolls.

## Responsive Behavior
- **Desktop (lg+):** Fixed sidebar always visible, content area fills right
- **Tablet (md):** Sidebar collapses to icon-only (64px) — labels hidden
- **Mobile (sm and below):** Sidebar hidden by default, triggered by a hamburger menu in a top bar

## Design Notes
- Sidebar uses semantic CSS variable classes (bg-sidebar, border-sidebar-border, etc.) to stay cohesive with the app theme in both light and dark mode.
- Active nav item uses an amber left accent dot with a subtle amber tinted background.
- The org header section is visually separated from the nav items with a subtle border.
- The EventFlow wordmark sits above the org header as a small logo lockup.
- Transitions: 200ms ease on hover states and dropdown open/close.
