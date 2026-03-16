import { useState } from 'react'
import { AppShell } from './components/AppShell'
import type { Organization } from './components/OrgHeader'

const MOCK_ORGS: Organization[] = [
  { id: '1', name: 'Utah Tech Week', slug: 'utah-tech-week' },
  { id: '2', name: 'SLC Startup Week', slug: 'slc-startup-week' },
]

export default function ShellPreview() {
  const [activeHref, setActiveHref] = useState('/events')
  const [organization, setOrganization] = useState<Organization | null>(MOCK_ORGS[0])
  const [isDarkMode, setIsDarkMode] = useState(
    document.documentElement.classList.contains('dark')
  )

  const navigationItems = [
    { label: 'Events', href: '/events', icon: 'events' as const, isActive: activeHref === '/events' },
  ]

  const handleToggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark')
    setIsDarkMode(isDark)
  }

  return (
    <div className="space-y-2">
      <div className="flex justify-end px-4 pt-3">
        <button
          onClick={() => setOrganization(organization ? null : MOCK_ORGS[0])}
          className="text-xs text-muted-foreground hover:text-foreground underline transition-colors"
        >
          {organization ? 'Preview: no org' : 'Preview: with org'}
        </button>
      </div>

      <AppShell
        navigationItems={navigationItems}
        organization={organization}
        allOrganizations={organization ? MOCK_ORGS : []}
        user={{
          name: 'Alex Morgan',
          email: 'alex@utahtechweek.com',
        }}
        isDarkMode={isDarkMode}
        onNavigate={(href) => setActiveHref(href)}
        onSelectOrg={(org) => setOrganization(org)}
        onCreateOrg={() => setOrganization(MOCK_ORGS[0])}
        onToggleTheme={handleToggleTheme}
        onLogout={() => console.log('Logout')}
      >
        <div className="p-8">
          <div className="mb-6">
            <h1 className="text-xl font-semibold text-foreground">Events</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Section content will render here.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">
              Design your section screens with{' '}
              <code className="font-mono text-amber-600 dark:text-amber-400">/design-screen</code>
            </p>
          </div>
        </div>
      </AppShell>
    </div>
  )
}
