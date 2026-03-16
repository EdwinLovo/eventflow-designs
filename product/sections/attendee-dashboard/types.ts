export type ScheduleView = 'list' | 'grid'
export type AgendaFilter = 'all' | 'my-agenda'
export type CapacityStatus = 'available' | 'limited' | 'full'

export interface AttendeeInfo {
  id: string
  name: string
  email: string
}

export interface AttendeeEvent {
  id: string
  name: string
  slug: string
  description: string
  coverImageUrl?: string | null
  startDate: string
  endDate: string
}

export interface AttendeeVenue {
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
}

export interface AttendeeScheduleItem {
  id: string
  venueId: string
  venueName: string
  title: string
  description?: string | null
  startTime: string
  endTime: string
  track?: string | null
  speakerName?: string | null
  speakerTitle?: string | null
  capacity?: number | null
  spotsRemaining?: number | null
  isFull: boolean
  /** Derived status: 'available' | 'limited' (≤10% spots left) | 'full' */
  capacityStatus: CapacityStatus
}

export interface AttendeeDashboardProps {
  attendee: AttendeeInfo
  event: AttendeeEvent
  venues: AttendeeVenue[]
  scheduleItems: AttendeeScheduleItem[]
  /** IDs of schedule items the attendee has added to their personal agenda */
  agendaItemIds: string[]
  scheduleView?: ScheduleView
  agendaFilter?: AgendaFilter
  /** Called when the attendee adds a session to their agenda */
  onAddToAgenda?: (sessionId: string) => void
  /** Called when the attendee removes a session from their agenda */
  onRemoveFromAgenda?: (sessionId: string) => void
  /** Called when the schedule list/grid view toggle changes */
  onScheduleViewChange?: (view: ScheduleView) => void
  /** Called when the all/my-agenda filter toggle changes */
  onAgendaFilterChange?: (filter: AgendaFilter) => void
}
