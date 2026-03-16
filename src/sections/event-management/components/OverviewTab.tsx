import { Pencil, Calendar, Globe, Lock, Ticket } from 'lucide-react'
import type { Event } from '@/../product/sections/event-management/types'

interface OverviewTabProps {
  event: Event
  onEdit?: () => void
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(0)}`
}

export function OverviewTab({ event, onEdit }: OverviewTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-foreground">{event.name}</h2>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">{event.description}</p>
        </div>
        <button
          onClick={onEdit}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground border border-border rounded-md hover:bg-muted transition-colors shrink-0"
        >
          <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
          Edit
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-card">
          <Calendar className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" strokeWidth={1.5} />
          <div>
            <p className="text-xs text-muted-foreground mb-0.5">Dates</p>
            <p className="text-sm font-medium text-foreground">{formatDate(event.startDate)}</p>
            {event.startDate !== event.endDate && (
              <p className="text-sm text-muted-foreground">→ {formatDate(event.endDate)}</p>
            )}
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-card">
          {event.visibility === 'public'
            ? <Globe className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" strokeWidth={1.5} />
            : <Lock className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" strokeWidth={1.5} />
          }
          <div>
            <p className="text-xs text-muted-foreground mb-0.5">Visibility</p>
            <p className="text-sm font-medium text-foreground capitalize">{event.visibility}</p>
            <p className="text-xs text-muted-foreground">
              {event.visibility === 'public' ? 'Listed publicly' : 'Invite-only link'}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-card">
          <Ticket className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" strokeWidth={1.5} />
          <div>
            <p className="text-xs text-muted-foreground mb-0.5">Ticket</p>
            <p className="text-sm font-medium text-foreground">
              {event.ticketType === 'paid' && event.ticketPriceCents
                ? `Paid — ${formatPrice(event.ticketPriceCents)}`
                : 'Free'}
            </p>
            <p className="text-xs text-muted-foreground">
              {event.ticketType === 'paid' ? 'Stripe Checkout' : 'No payment required'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
