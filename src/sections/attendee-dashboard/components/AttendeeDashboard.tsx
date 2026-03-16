import { Separator } from '@/components/ui/separator'
import type { AttendeeDashboardProps } from '@/../product/sections/attendee-dashboard/types'
import { AttendeeHeader } from './AttendeeHeader'
import { AttendeeSchedule } from './AttendeeSchedule'
import { AttendeeVenueSection } from './AttendeeVenueSection'

export function AttendeeDashboard({
  attendee,
  event,
  venues,
  scheduleItems,
  agendaItemIds,
  scheduleView = 'list',
  agendaFilter = 'all',
  onAddToAgenda,
  onRemoveFromAgenda,
  onScheduleViewChange,
  onAgendaFilterChange,
}: AttendeeDashboardProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky header — shows event name while scrolling */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-12 flex items-center">
          <p className="text-sm font-semibold text-foreground truncate">{event.name}</p>
        </div>
      </header>

      {/* Hero + attendee info */}
      <AttendeeHeader attendee={attendee} event={event} />

      {/* Schedule */}
      <AttendeeSchedule
        items={scheduleItems}
        venues={venues}
        agendaItemIds={agendaItemIds}
        scheduleView={scheduleView}
        agendaFilter={agendaFilter}
        onAddToAgenda={onAddToAgenda}
        onRemoveFromAgenda={onRemoveFromAgenda}
        onScheduleViewChange={onScheduleViewChange}
        onAgendaFilterChange={onAgendaFilterChange}
      />

      {/* Venues + map */}
      <AttendeeVenueSection venues={venues} />

      {/* Footer */}
      <Separator />
      <footer className="max-w-4xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>{event.name}</span>
        <span>Powered by <span className="font-medium text-foreground">EventFlow</span></span>
      </footer>
    </div>
  )
}
