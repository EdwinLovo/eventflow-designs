import type { ReactNode } from 'react'
import { MainNav, type NavItem } from './MainNav'
import type { Organization } from './OrgHeader'

interface AppShellProps {
  children: ReactNode
  navigationItems: NavItem[]
  organization: Organization | null
  allOrganizations?: Organization[]
  user: {
    name: string
    email?: string
    avatarUrl?: string
  }
  isDarkMode?: boolean
  onNavigate?: (href: string) => void
  onSelectOrg?: (org: Organization) => void
  onCreateOrg?: () => void
  onToggleTheme?: () => void
  onLogout?: () => void
}

export function AppShell({
  children,
  navigationItems,
  organization,
  allOrganizations,
  user,
  isDarkMode,
  onNavigate,
  onSelectOrg,
  onCreateOrg,
  onToggleTheme,
  onLogout,
}: AppShellProps) {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <MainNav
        navigationItems={navigationItems}
        organization={organization}
        allOrganizations={allOrganizations}
        user={user}
        isDarkMode={isDarkMode}
        onNavigate={onNavigate}
        onSelectOrg={onSelectOrg}
        onCreateOrg={onCreateOrg}
        onToggleTheme={onToggleTheme}
        onLogout={onLogout}
      />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
