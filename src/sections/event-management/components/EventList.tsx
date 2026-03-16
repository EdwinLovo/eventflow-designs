import { Plus, CalendarX } from 'lucide-react'
import type { EventManagementProps } from '@/../product/sections/event-management/types'
import { EventRow } from './EventRow'

type EventListProps = Pick<
  EventManagementProps,
  'events' | 'onSelectEvent' | 'onCreateEvent' | 'onEditEvent' | 'onDeleteEvent'
>

export function EventList({
  events,
  onSelectEvent,
  onCreateEvent,
  onEditEvent,
  onDeleteEvent,
}: EventListProps) {
  return (
    <div className="p-6 max-w-6xl mx-auto">

      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Events</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {events.length === 0
              ? 'No events yet'
              : `${events.length} event${events.length !== 1 ? 's' : ''}`}
          </p>
        </div>
        <button
          onClick={onCreateEvent}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-white text-sm font-medium transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" strokeWidth={2} />
          New Event
        </button>
      </div>

      {/* Empty state */}
      {events.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border bg-muted/30 py-16 flex flex-col items-center justify-center text-center">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mb-3">
            <CalendarX className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
          </div>
          <p className="text-sm font-medium text-foreground mb-1">No events yet</p>
          <p className="text-sm text-muted-foreground mb-4">
            Create your first event to get started.
          </p>
          <button
            onClick={onCreateEvent}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" strokeWidth={2} />
            New Event
          </button>
        </div>
      ) : (
        /* Events table */
        <div className="rounded-lg border border-border overflow-hidden bg-card">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Name
                </th>
                <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">
                  Dates
                </th>
                <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Visibility
                </th>
                <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Ticket
                </th>
                <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide text-right">
                  Sessions
                </th>
                <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide text-right">
                  Registrations
                </th>
                <th className="px-4 py-2.5 w-16" />
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <EventRow
                  key={event.id}
                  event={event}
                  onSelect={() => onSelectEvent?.(event.id)}
                  onEdit={() => onEditEvent?.(event.id)}
                  onDelete={() => onDeleteEvent?.(event.id)}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
