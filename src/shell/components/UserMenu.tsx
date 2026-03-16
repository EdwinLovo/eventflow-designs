import { LogOut, Sun, Moon, ChevronUp } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface UserMenuProps {
  user: {
    name: string
    email?: string
    avatarUrl?: string
  }
  isDarkMode?: boolean
  onToggleTheme?: () => void
  onLogout?: () => void
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function UserMenu({ user, isDarkMode, onToggleTheme, onLogout }: UserMenuProps) {
  return (
    <div className="border-t border-sidebar-border p-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="w-full flex items-center gap-3 px-2 py-2 rounded-md hover:bg-sidebar-accent transition-colors text-left group">
            {/* Avatar */}
            <div className="w-7 h-7 rounded-full bg-amber-100 dark:bg-amber-500/20 flex items-center justify-center shrink-0">
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-7 h-7 rounded-full object-cover"
                />
              ) : (
                <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                  {getInitials(user.name)}
                </span>
              )}
            </div>

            {/* Name + email */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate leading-tight">
                {user.name}
              </p>
              {user.email && (
                <p className="text-xs text-muted-foreground truncate leading-tight">
                  {user.email}
                </p>
              )}
            </div>

            <ChevronUp
              className="w-3.5 h-3.5 text-muted-foreground shrink-0 transition-transform group-data-[state=open]:rotate-180"
              strokeWidth={1.5}
            />
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          side="top"
          align="start"
          sideOffset={8}
          className="w-52"
        >
          <DropdownMenuItem onClick={onToggleTheme}>
            {isDarkMode ? (
              <Sun className="w-4 h-4 mr-2" strokeWidth={1.5} />
            ) : (
              <Moon className="w-4 h-4 mr-2" strokeWidth={1.5} />
            )}
            {isDarkMode ? 'Light mode' : 'Dark mode'}
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={onLogout}
            className="text-destructive focus:text-destructive"
          >
            <LogOut className="w-4 h-4 mr-2" strokeWidth={1.5} />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
