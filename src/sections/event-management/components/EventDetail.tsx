import { ArrowLeft, Calendar } from 'lucide-react'
import type { EventManagementProps, EventDetailTab } from '@/../product/sections/event-management/types'
import { OverviewTab } from './OverviewTab'
import { ScheduleTab } from './ScheduleTab'
import { VenuesTab } from './VenuesTab'
import { RegistrationsTab } from './RegistrationsTab'
import { AnalyticsTab } from './AnalyticsTab'

type EventDetailProps = Pick<
  EventManagementProps,
  | 'selectedEvent'
  | 'activeTab'
  | 'venues'
  | 'scheduleItems'
  | 'registrations'
  | 'analytics'
  | 'onBackToList'
  | 'onTabChange'
  | 'onEditEvent'
  | 'onCreateScheduleItem'
  | 'onEditScheduleItem'
  | 'onDeleteScheduleItem'
  | 'onCreateVenue'
  | 'onEditVenue'
  | 'onDeleteVenue'
  | 'onExportRegistrations'
>

const TABS: { id: EventDetailTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'venues', label: 'Venues' },
  { id: 'registrations', label: 'Registrations' },
  { id: 'analytics', label: 'Analytics' },
]

function formatDateRange(start: string, end: string) {
  const s = new Date(start)
  const e = new Date(end)
  const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }
  if (start === end) return s.toLocaleDateString('en-US', { ...opts, year: 'numeric' })
  if (s.getMonth() === e.getMonth())
    return `${s.toLocaleDateString('en-US', opts)}–${e.getDate()}, ${e.getFullYear()}`
  return `${s.toLocaleDateString('en-US', opts)} – ${e.toLocaleDateString('en-US', { ...opts, year: 'numeric' })}`
}

export function EventDetail({
  selectedEvent,
  activeTab = 'overview',
  venues = [],
  scheduleItems = [],
  registrations = [],
  analytics,
  onBackToList,
  onTabChange,
  onEditEvent,
  onCreateScheduleItem,
  onEditScheduleItem,
  onDeleteScheduleItem,
  onCreateVenue,
  onEditVenue,
  onDeleteVenue,
  onExportRegistrations,
}: EventDetailProps) {
  if (!selectedEvent) return null

  return (
    <div className="flex flex-col h-full">
      {/* Sticky header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border">
        <div className="px-6 pt-5 pb-0 max-w-5xl mx-auto">
          {/* Back link */}
          <button
            onClick={onBackToList}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-3 -ml-0.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            All events
          </button>

          {/* Event name + date */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-xl font-semibold text-foreground">{selectedEvent.name}</h1>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-0.5">
                <Calendar className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                {formatDateRange(selectedEvent.startDate, selectedEvent.endDate)}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-0 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange?.(tab.id)}
                className={[
                  'px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors',
                  activeTab === tab.id
                    ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                    : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border',
                ].join(' ')}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-6 py-6 max-w-5xl mx-auto">
          {activeTab === 'overview' && (
            <OverviewTab
              event={selectedEvent}
              onEdit={() => onEditEvent?.(selectedEvent.id)}
            />
          )}
          {activeTab === 'schedule' && (
            <ScheduleTab
              items={scheduleItems}
              venues={venues}
              onAdd={onCreateScheduleItem}
              onEdit={onEditScheduleItem}
              onDelete={onDeleteScheduleItem}
            />
          )}
          {activeTab === 'venues' && (
            <VenuesTab
              venues={venues}
              onAdd={onCreateVenue}
              onEdit={onEditVenue}
              onDelete={onDeleteVenue}
            />
          )}
          {activeTab === 'registrations' && (
            <RegistrationsTab
              registrations={registrations}
              onExport={onExportRegistrations}
            />
          )}
          {activeTab === 'analytics' && analytics && (
            <AnalyticsTab analytics={analytics} />
          )}
        </div>
      </div>
    </div>
  )
}
