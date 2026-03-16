export type Visibility = 'public' | 'private'
export type TicketType = 'free' | 'paid'
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'free'
export type EventDetailTab = 'overview' | 'schedule' | 'venues' | 'registrations' | 'analytics'

export interface Event {
  id: string
  name: string
  slug: string
  description: string
  coverImageUrl?: string | null
  startDate: string
  endDate: string
  visibility: Visibility
  ticketType: TicketType
  ticketPriceCents?: number | null
  createdAt: string
  registrationCount: number
  sessionCount: number
}

export interface Venue {
  id: string
  eventId: string
  name: string
  address: string
  latitude: number
  longitude: number
}

export interface ScheduleItem {
  id: string
  eventId: string
  venueId?: string | null
  venueName?: string | null
  title: string
  description?: string | null
  startTime: string
  endTime: string
  capacity?: number | null
  track?: string | null
  speakerName?: string | null
  speakerTitle?: string | null
}

export interface Registration {
  id: string
  eventId: string
  attendeeName: string
  attendeeEmail: string
  paymentStatus: PaymentStatus
  registeredAt: string
}

export interface SessionInterest {
  sessionId: string
  title: string
  agendaCount: number
}

export interface Analytics {
  totalRegistrations: number
  registrationsOverTime: Array<{ date: string; count: number }>
  topSessions: SessionInterest[]
}

export interface EventManagementProps {
  events: Event[]
  selectedEvent?: Event | null
  activeTab?: EventDetailTab
  venues?: Venue[]
  scheduleItems?: ScheduleItem[]
  registrations?: Registration[]
  analytics?: Analytics

  /** Navigate into an event's detail view */
  onSelectEvent?: (eventId: string) => void
  /** Go back to the events list from event detail */
  onBackToList?: () => void
  /** Switch tabs within event detail */
  onTabChange?: (tab: EventDetailTab) => void

  /** Open the create event modal */
  onCreateEvent?: () => void
  /** Open the edit event modal */
  onEditEvent?: (eventId: string) => void
  /** Delete an event */
  onDeleteEvent?: (eventId: string) => void

  /** Open the create schedule item modal */
  onCreateScheduleItem?: () => void
  /** Open the edit schedule item modal */
  onEditScheduleItem?: (itemId: string) => void
  /** Delete a schedule item */
  onDeleteScheduleItem?: (itemId: string) => void

  /** Open the create venue modal */
  onCreateVenue?: () => void
  /** Open the edit venue modal */
  onEditVenue?: (venueId: string) => void
  /** Delete a venue */
  onDeleteVenue?: (venueId: string) => void

  /** Download registrations as CSV */
  onExportRegistrations?: () => void
}
