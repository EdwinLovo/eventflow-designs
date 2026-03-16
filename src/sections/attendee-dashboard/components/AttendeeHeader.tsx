import { Calendar, Zap } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { AttendeeInfo, AttendeeEvent } from '@/../product/sections/attendee-dashboard/types'

interface AttendeeHeaderProps {
  attendee: AttendeeInfo
  event: AttendeeEvent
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

function initials(name: string) {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
}

export function AttendeeHeader({ attendee, event }: AttendeeHeaderProps) {
  return (
    <div className="relative w-full h-56 md:h-72 overflow-hidden">
      {/* Background: cover image or gradient */}
      {event.coverImageUrl ? (
        <img
          src={event.coverImageUrl}
          alt={event.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950">
          {/* Subtle EventFlow mark — bottom right corner */}
          <div className="absolute bottom-4 right-4 flex items-center gap-2 opacity-75">
            <div className="w-6 h-6 rounded-md bg-amber-500 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-white text-sm font-semibold tracking-tight">EventFlow</span>
          </div>
        </div>
      )}

      {/* Bottom gradient scrim for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Overlaid content */}
      <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 pb-6 max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight drop-shadow-sm">
              {event.name}
            </h1>
            <div className="mt-2">
              <Badge className="gap-1.5 font-normal bg-white/15 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm">
                <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                {formatDateRange(event.startDate, event.endDate)}
              </Badge>
            </div>
          </div>

          {/* Attendee identity */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center shrink-0 ring-2 ring-white/20">
              <span className="text-xs font-bold text-white">{initials(attendee.name)}</span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white leading-tight truncate drop-shadow-sm">
                {attendee.name}
              </p>
              <p className="text-xs text-white/70 truncate">{attendee.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
