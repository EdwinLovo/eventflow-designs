export type Visibility = 'public' | 'private'
export type TicketType = 'free' | 'paid'
export type ScheduleView = 'list' | 'grid'
export type RegistrationState = 'idle' | 'loading' | 'success' | 'already-registered'

export interface PublicEvent {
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
}

export interface PublicVenue {
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
}

export interface PublicScheduleItem {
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
}

export interface RegistrationModalState {
  idle: { title: string; submitLabel: string; submitLabelPaid: string }
  loading: { submitLabel: string }
  success: { title: string; message: string; ctaLabel: string }
  alreadyRegistered: { title: string; message: string; ctaLabel: string }
}

export interface RegistrationModal {
  states: RegistrationModalState
}

export interface PublicEventPageProps {
  event: PublicEvent
  venues: PublicVenue[]
  scheduleItems: PublicScheduleItem[]
  registrationModal: RegistrationModal
  scheduleView?: ScheduleView
  registrationState?: RegistrationState
  /** Called when the visitor clicks Register */
  onRegister?: () => void
  /** Called when registration form is submitted */
  onSubmitRegistration?: (data: { name: string; email: string }) => void
  /** Called to dismiss the registration modal */
  onCloseRegistrationModal?: () => void
  /** Called when schedule view toggle changes */
  onScheduleViewChange?: (view: ScheduleView) => void
}
