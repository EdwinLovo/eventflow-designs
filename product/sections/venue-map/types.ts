export interface VenueMapVenue {
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
}

export interface VenueMapProps {
  venues: VenueMapVenue[]
  /** Called when a venue pin is clicked, with the venue's id */
  onVenueClick?: (venueId: string) => void
}
