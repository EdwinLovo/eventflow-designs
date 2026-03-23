import { Calendar, MapPin, Ticket, Zap } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { OrganizationEvent } from '@/../product/sections/organization-landing-page/types'

interface EventCardProps {
  event: OrganizationEvent
  onEventClick?: () => void
}

function formatDateRange(start: string, end: string) {
  const s = new Date(start)
  const e = new Date(end)
  const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }
  if (start === end) return s.toLocaleDateString('en-US', { ...opts, year: 'numeric' })
  if (s.getMonth() === e.getMonth())
    return `${s.toLocaleDateString('en-US', opts)}–${e.getDate()}, ${e.getFullYear()}`
  return `${s.toLocaleDateString('en-US', opts)} – ${e.toLocaleDateString('en-US', { ...opts, year: 'numeric' })}`
}

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(0)}`
}

export function EventCard({ event, onEventClick }: EventCardProps) {
  const isPaid = event.ticketType === 'paid' && event.ticketPriceCents
  const isPast = !event.isUpcoming

  return (
    <button
      onClick={onEventClick}
      className={`group w-full text-left rounded-xl border border-border bg-card overflow-hidden transition-all duration-200 hover:shadow-md hover:border-amber-200 dark:hover:border-amber-500/30 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${isPast ? 'opacity-60' : ''}`}
    >
      {/* Cover image */}
      <div className="relative h-40 sm:h-44 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        {event.coverImageUrl ? (
          <img
            src={event.coverImageUrl}
            alt=""
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${isPast ? 'grayscale' : ''}`}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-zinc-200 via-zinc-100 to-zinc-200 dark:from-zinc-800 dark:via-zinc-900 dark:to-zinc-800 flex items-center justify-center">
            <div className="flex items-center gap-2 opacity-20">
              <Zap className="w-5 h-5" strokeWidth={2} />
              <span className="text-sm font-semibold tracking-wide">EventFlow</span>
            </div>
          </div>
        )}

        {/* Ticket badge overlay */}
        <div className="absolute top-3 right-3">
          <Badge
            className={
              isPaid
                ? 'bg-amber-500 text-white border-0 shadow-sm shadow-amber-500/25'
                : 'bg-zinc-900/70 text-white border-0 backdrop-blur-sm'
            }
          >
            {isPaid ? formatPrice(event.ticketPriceCents!) : 'Free'}
          </Badge>
        </div>

        {isPast && (
          <div className="absolute top-3 left-3">
            <Badge className="bg-zinc-900/70 text-white border-0 backdrop-blur-sm text-[10px] uppercase tracking-wider">
              Past
            </Badge>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-4 sm:p-5">
        <h3 className="font-semibold text-foreground text-base sm:text-lg leading-snug group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-2">
          {event.name}
        </h3>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2.5 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
            {formatDateRange(event.startDate, event.endDate)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
            {event.venueName}
          </span>
        </div>

        {event.description && (
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {event.description}
          </p>
        )}

        {/* View event link */}
        <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">
          <Ticket className="w-3.5 h-3.5" strokeWidth={2} />
          <span>View event &amp; register</span>
        </div>
      </div>
    </button>
  )
}
