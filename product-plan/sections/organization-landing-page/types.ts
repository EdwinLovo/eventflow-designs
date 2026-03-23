export type TicketType = 'free' | 'paid'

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
  ticketType: TicketType
  ticketPriceCents?: number | null
  isUpcoming: boolean
}

export interface OrganizationLandingPageProps {
  organization: PublicOrganization
  events: OrganizationEvent[]
  /** Called when a visitor clicks an event card to view event details */
  onEventClick?: (eventId: string) => void
}
