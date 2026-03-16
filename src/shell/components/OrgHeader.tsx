import { ChevronsUpDown, Plus, Building2, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu'

export interface Organization {
  id: string
  name: string
  slug: string
}

interface OrgHeaderProps {
  organization: Organization | null
  allOrganizations?: Organization[]
  onSelectOrg?: (org: Organization) => void
  onCreateOrg?: () => void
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

export function OrgHeader({
  organization,
  allOrganizations = [],
  onSelectOrg,
  onCreateOrg,
}: OrgHeaderProps) {
  if (!organization) {
    return (
      <div className="px-3 py-4 border-b border-sidebar-border">
        <div className="rounded-lg border border-dashed border-border bg-muted/50 p-4 text-center space-y-3">
          <div className="flex justify-center">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <Building2 className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
            </div>
          </div>
          <div className="space-y-0.5">
            <p className="text-sm font-medium text-foreground">No organization yet</p>
            <p className="text-xs text-muted-foreground">Create one to get started</p>
          </div>
          <Button
            size="sm"
            onClick={onCreateOrg}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white border-0"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Create Organization
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="px-3 py-3 border-b border-sidebar-border">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="w-full flex items-center gap-2.5 px-2 py-2 rounded-md hover:bg-sidebar-accent transition-colors text-left group">
            {/* Org avatar */}
            <div className="w-7 h-7 rounded-md bg-amber-500 flex items-center justify-center shrink-0">
              <span className="text-xs font-bold text-white">
                {getInitials(organization.name)}
              </span>
            </div>

            {/* Org name + slug */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-sidebar-foreground truncate leading-tight">
                {organization.name}
              </p>
              <p className="text-xs text-muted-foreground truncate leading-tight">
                {organization.slug}
              </p>
            </div>

            <ChevronsUpDown
              className="w-3.5 h-3.5 text-muted-foreground shrink-0"
              strokeWidth={1.5}
            />
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent side="bottom" align="start" sideOffset={4} className="w-56">
          <DropdownMenuLabel className="text-xs text-muted-foreground font-normal">
            Organizations
          </DropdownMenuLabel>

          {allOrganizations.map((org) => (
            <DropdownMenuItem
              key={org.id}
              onClick={() => onSelectOrg?.(org)}
              className="flex items-center gap-2.5"
            >
              <div className="w-5 h-5 rounded bg-amber-500 flex items-center justify-center shrink-0">
                <span className="text-[10px] font-bold text-white">
                  {getInitials(org.name)}
                </span>
              </div>
              <span className="flex-1 truncate">{org.name}</span>
              {org.id === organization.id && (
                <Check className="w-3.5 h-3.5 text-amber-500 shrink-0" strokeWidth={2} />
              )}
            </DropdownMenuItem>
          ))}

          <DropdownMenuSeparator />

          <DropdownMenuItem onClick={onCreateOrg}>
            <Plus className="w-4 h-4 mr-2 text-muted-foreground" strokeWidth={1.5} />
            Create organization
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
