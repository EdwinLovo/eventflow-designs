// =============================================================================
// UI Data Shapes — Combined Reference
//
// These types define the data that UI components expect to receive as props.
// They are a frontend contract, not a database schema. How you model, store,
// and fetch this data is an implementation decision.
// =============================================================================

// -----------------------------------------------------------------------------
// From: sections/organizer-login
// -----------------------------------------------------------------------------

export type FeatureIcon = 'calendar' | 'map-pin' | 'bar-chart'

export interface FeatureHighlight {
  icon: FeatureIcon
  title: string
  description: string
}

export interface OrganizerLoginData {
  tagline: string
  description: string
  features: FeatureHighlight[]
  organizerNotice: string
}

// -----------------------------------------------------------------------------
// From: sections/event-management
// -----------------------------------------------------------------------------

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

// -----------------------------------------------------------------------------
// From: sections/public-event-page
// -----------------------------------------------------------------------------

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

// -----------------------------------------------------------------------------
// From: sections/attendee-dashboard
// -----------------------------------------------------------------------------

export type CapacityStatus = 'available' | 'limited' | 'full'
export type AgendaFilter = 'all' | 'my-agenda'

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

// -----------------------------------------------------------------------------
// From: sections/venue-map
// -----------------------------------------------------------------------------

export interface VenueMapVenue {
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
}

// -----------------------------------------------------------------------------
// From: sections/organization-landing-page
// -----------------------------------------------------------------------------

export type OrgLandingTicketType = 'free' | 'paid'

export type SocialPlatform = 'twitter' | 'linkedin' | 'instagram' | 'website'

export interface SocialLink {
  platform: SocialPlatform
  url: string
}

export interface PublicOrganization {
  id: string
  name: string
  slug: string
  description: string
  logoUrl?: string | null
  coverImageUrl?: string | null
  socialLinks: SocialLink[]
}

export interface OrganizationEvent {
  id: string
  name: string
  slug: string
  description: string
  coverImageUrl?: string | null
  startDate: string
  endDate: string
  venueName: string
  ticketType: OrgLandingTicketType
  ticketPriceCents?: number | null
  isUpcoming: boolean
}

// -----------------------------------------------------------------------------
// From: sections/eventflow-landing-page
// -----------------------------------------------------------------------------

export interface Hero {
  headline: string
  subtitle: string
  primaryCta: string
  secondaryCta?: string
}

export interface NavLink {
  label: string
  anchor: string
}

export interface Feature {
  id: string
  problem: string
  solution: string
  description: string
  icon: string
}

export interface Step {
  number: number
  title: string
  description: string
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  title: string
  avatarUrl?: string | null
}

export interface Pricing {
  headline: string
  description: string
  ctaLabel: string
  footnote?: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface FooterCta {
  headline: string
  subtitle: string
  ctaLabel: string
}
