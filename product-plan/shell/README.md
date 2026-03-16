# Application Shell

The EventFlow organizer shell wraps all admin-facing sections with a fixed sidebar layout. The sidebar is organized around the current organization context — showing the active org at the top and all org-scoped navigation below it.

## Layout

**Pattern:** Fixed sidebar (240px) on the left, content area on the right with its own scroll context.

**Navigation:**
- EventFlow wordmark at the top
- Organization switcher (org name, dropdown to switch or create)
- Nav items: Events → /events (calendar icon)
- User menu at the bottom (name, email, theme toggle, logout)

**Responsive:**
- Desktop: Fixed sidebar always visible
- Tablet (md): Sidebar collapses to icon-only (64px)
- Mobile: Sidebar hidden, hamburger menu in top bar

## Components

- `AppShell.tsx` — Main layout wrapper that composes MainNav + content area
- `MainNav.tsx` — Full sidebar with logo, org header, nav items, and user menu
- `OrgHeader.tsx` — Organization switcher with dropdown (empty state when no org)
- `UserMenu.tsx` — User avatar + name/email + theme toggle + logout dropdown

## Usage

```tsx
import { AppShell } from './components/AppShell'

<AppShell
  navigationItems={[
    { label: 'Events', href: '/events', icon: 'events', isActive: true },
  ]}
  organization={{ id: '1', name: 'Utah Tech Week', slug: 'utah-tech-week' }}
  allOrganizations={[...]}
  user={{ name: 'Alex Morgan', email: 'alex@example.com' }}
  isDarkMode={false}
  onNavigate={(href) => router.push(href)}
  onSelectOrg={(org) => setActiveOrg(org)}
  onCreateOrg={() => openCreateOrgModal()}
  onToggleTheme={() => toggleDarkMode()}
  onLogout={() => signOut()}
>
  {/* Page content */}
</AppShell>
```

## Dependencies

- ShadCN UI: `DropdownMenu` (in OrgHeader, UserMenu)
- Lucide React: Calendar, Zap, ChevronsUpDown, ChevronUp, Building2, Check, Plus, LogOut, Sun, Moon
