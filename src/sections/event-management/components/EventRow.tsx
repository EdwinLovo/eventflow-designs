import { Pencil, Trash2, ArrowRight, Users, Calendar } from 'lucide-react'
import type { Event } from '@/../product/sections/event-management/types'

interface EventRowProps {
  event: Event
  onSelect?: () => void
  onEdit?: () => void
  onDelete?: () => void
}

function formatDateRange(start: string, end: string): string {
  const s = new Date(start)
  const e = new Date(end)
  const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }
  if (start === end) return s.toLocaleDateString('en-US', { ...opts, year: 'numeric' })
  if (s.getMonth() === e.getMonth()) {
    return `${s.toLocaleDateString('en-US', opts)}–${e.getDate()}, ${e.getFullYear()}`
  }
  return `${s.toLocaleDateString('en-US', opts)} – ${e.toLocaleDateString('en-US', { ...opts, year: 'numeric' })}`
}

function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(0)}`
}

export function EventRow({ event, onSelect, onEdit, onDelete }: EventRowProps) {
  return (
    <tr
      className="group border-b border-border hover:bg-muted/40 transition-colors cursor-pointer"
      onClick={onSelect}
    >
      {/* Name */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
            {event.name}
          </p>
          <ArrowRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity -ml-1" strokeWidth={1.5} />
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">{event.slug}</p>
      </td>

      {/* Dates */}
      <td className="px-4 py-3 whitespace-nowrap">
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Calendar className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
          {formatDateRange(event.startDate, event.endDate)}
        </div>
      </td>

      {/* Visibility */}
      <td className="px-4 py-3">
        <span className={[
          'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium',
          event.visibility === 'public'
            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
            : 'bg-muted text-muted-foreground',
        ].join(' ')}>
          {event.visibility === 'public' ? 'Public' : 'Private'}
        </span>
      </td>

      {/* Ticket */}
      <td className="px-4 py-3">
        <span className={[
          'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium',
          event.ticketType === 'paid'
            ? 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'
            : 'bg-muted text-muted-foreground',
        ].join(' ')}>
          {event.ticketType === 'paid' && event.ticketPriceCents
            ? formatPrice(event.ticketPriceCents)
            : 'Free'}
        </span>
      </td>

      {/* Sessions */}
      <td className="px-4 py-3 text-sm text-muted-foreground text-right tabular-nums">
        {event.sessionCount}
      </td>

      {/* Registrations */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground justify-end">
          <Users className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
          <span className="tabular-nums">{event.registrationCount.toLocaleString()}</span>
        </div>
      </td>

      {/* Actions */}
      <td className="px-4 py-3">
        <div
          className="flex items-center gap-1 justify-end opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onEdit}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            title="Edit event"
          >
            <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
          <button
            onClick={onDelete}
            className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            title="Delete event"
          >
            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </td>
    </tr>
  )
}
