# Milestone 1: Shell

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** None

## Goal

Implement the persistent application shell that wraps all authenticated sections of EventFlow. This includes the sidebar navigation, organization switcher, and user menu.

---

## What to Build

### Layout Pattern

The shell uses a sidebar layout:
- **Left sidebar** — fixed width, full height, contains logo, org switcher, nav items, user menu
- **Main content area** — scrollable, fills remaining width

```
┌──────────────────┬──────────────────────────────────┐
│  Sidebar         │  Main Content (scrollable)        │
│  - Logo          │                                   │
│  - OrgHeader     │  <children />                     │
│  - Nav items     │                                   │
│  - UserMenu      │                                   │
└──────────────────┴──────────────────────────────────┘
```

On mobile, the sidebar collapses to a top bar or hamburger menu (implementation detail left to you).

---

## Components

### AppShell

Wraps authenticated pages. Renders the sidebar and a scrollable main area.

**Props:**
```typescript
interface AppShellProps {
  orgs: Org[]
  activeOrgId: string | null
  onOrgChange: (orgId: string) => void
  user: User
  onLogout: () => void
  navItems: NavItem[]
  activeNavItemId: string
  children: React.ReactNode
}
```

### MainNav

The sidebar component. Renders logo, OrgHeader, nav items list, and UserMenu at bottom.

**Nav item structure:**
```typescript
interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  href: string
}
```

Active nav item is highlighted (amber accent).

### OrgHeader

Organization switcher shown at the top of the sidebar below the logo.

- Shows the current org name and a chevron icon
- Click opens a dropdown listing all orgs the user belongs to
- Selecting an org calls `onOrgChange(orgId)`
- If no org exists, shows "No organization" placeholder with a "Create org" option

### UserMenu

Shown at the bottom of the sidebar.

- Shows user avatar (initials fallback if no photo), name, and email
- Click opens a dropdown with: Theme toggle (light/dark), Logout button

---

## Design Tokens to Apply

- **Primary accent:** `amber-500` / `amber-400` (dark mode)
- **Sidebar background:** `zinc-950` (dark), `zinc-100` (light)
- **Active nav item:** amber left border + amber text
- **Logo text:** "EventFlow" in `font-semibold`

See `design-system/tokens.css` and `design-system/tailwind-colors.md` for full token reference.

---

## Acceptance Criteria

- [ ] Sidebar renders with logo, org switcher, nav items, and user menu
- [ ] Active nav item is visually highlighted
- [ ] Org switcher dropdown opens/closes on click
- [ ] Selecting an org calls `onOrgChange` with the correct id
- [ ] "No organization" empty state renders when `orgs` is empty
- [ ] User menu dropdown shows theme toggle and logout button
- [ ] Logout button calls `onLogout`
- [ ] Shell is responsive (sidebar collapses or adapts on small screens)
- [ ] Light and dark mode both look correct
