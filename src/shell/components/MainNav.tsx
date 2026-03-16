import { Calendar, Zap } from 'lucide-react'
import { OrgHeader, type Organization } from './OrgHeader'
import { UserMenu } from './UserMenu'

export interface NavItem {
  label: string
  href: string
  icon: 'events'
  isActive?: boolean
}

interface MainNavProps {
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

const iconMap = {
  events: Calendar,
}

export function MainNav({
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
}: MainNavProps) {
  return (
    <aside className="w-60 shrink-0 h-screen sticky top-0 flex flex-col bg-sidebar border-r border-sidebar-border">
      {/* Logo lockup */}
      <div className="px-4 py-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-amber-500 flex items-center justify-center shrink-0">
            <Zap className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-xs font-semibold text-muted-foreground tracking-widest uppercase">
            EventFlow
          </span>
        </div>
      </div>

      {/* Organization context */}
      <OrgHeader
        organization={organization}
        allOrganizations={allOrganizations}
        onSelectOrg={onSelectOrg}
        onCreateOrg={onCreateOrg}
      />

      {/* Nav items — only shown when org exists */}
      {organization && (
        <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-0.5">
          {navigationItems.map((item) => {
            const Icon = iconMap[item.icon]
            return (
              <button
                key={item.href}
                onClick={() => onNavigate?.(item.href)}
                className={[
                  'w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors text-left',
                  item.isActive
                    ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 font-medium'
                    : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                ].join(' ')}
              >
                <Icon
                  className={[
                    'w-4 h-4 shrink-0',
                    item.isActive
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-muted-foreground',
                  ].join(' ')}
                  strokeWidth={item.isActive ? 2 : 1.5}
                />
                {item.label}
                {item.isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
                )}
              </button>
            )
          })}
        </nav>
      )}

      {!organization && <div className="flex-1" />}

      {/* User menu */}
      <UserMenu
        user={user}
        isDarkMode={isDarkMode}
        onToggleTheme={onToggleTheme}
        onLogout={onLogout}
      />
    </aside>
  )
}
