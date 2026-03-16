import { Calendar, Ticket, Globe, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { PublicEvent } from '@/../product/sections/public-event-page/types'

interface EventHeroProps {
  event: PublicEvent
  onRegister?: () => void
}

function formatDateRange(start: string, end: string) {
  const s = new Date(start)
  const e = new Date(end)
  const opts: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric' }
  if (start === end) return s.toLocaleDateString('en-US', { ...opts, year: 'numeric' })
  if (s.getMonth() === e.getMonth())
    return `${s.toLocaleDateString('en-US', opts)}–${e.getDate()}, ${e.getFullYear()}`
  return `${s.toLocaleDateString('en-US', opts)} – ${e.toLocaleDateString('en-US', { ...opts, year: 'numeric' })}`
}

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(0)}`
}

export function EventHero({ event, onRegister }: EventHeroProps) {
  const isPaid = event.ticketType === 'paid' && event.ticketPriceCents

  return (
    <div className="relative overflow-hidden">
      {/* Cover image or gradient fallback */}
      {event.coverImageUrl ? (
        <img src={event.coverImageUrl} alt={event.name} className="w-full h-56 md:h-72 object-cover" />
      ) : (
        <div className="w-full h-56 md:h-72 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 dark:from-slate-900 dark:via-slate-950 dark:to-black flex items-center justify-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl" />
          <div className="relative flex items-center gap-3 opacity-30">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-white text-xl font-bold tracking-tight">EventFlow</span>
          </div>
        </div>
      )}

      {/* Content below hero image */}
      <div className="px-4 sm:px-6 py-6 max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight leading-tight mb-3">
              {event.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="gap-1.5 font-normal text-muted-foreground">
                <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                {formatDateRange(event.startDate, event.endDate)}
              </Badge>
              <Badge variant="outline" className="gap-1.5 font-normal text-muted-foreground">
                <Globe className="w-3.5 h-3.5" strokeWidth={1.5} />
                {event.visibility === 'public' ? 'Public event' : 'Private event'}
              </Badge>
              <Badge
                variant="outline"
                className={isPaid
                  ? 'gap-1.5 font-normal border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400'
                  : 'gap-1.5 font-normal text-muted-foreground'}
              >
                <Ticket className="w-3.5 h-3.5" strokeWidth={1.5} />
                {isPaid ? `${formatPrice(event.ticketPriceCents!)} per ticket` : 'Free'}
              </Badge>
            </div>
          </div>

          <Button
            onClick={onRegister}
            className="shrink-0 bg-amber-500 hover:bg-amber-600 text-white shadow-sm shadow-amber-500/20"
          >
            {isPaid ? `Register — ${formatPrice(event.ticketPriceCents!)}` : 'Register — Free'}
          </Button>
        </div>

        {/* Description */}
        {event.description && (
          <p className="mt-5 text-muted-foreground leading-relaxed text-sm sm:text-base max-w-2xl">
            {event.description}
          </p>
        )}
      </div>
    </div>
  )
}
