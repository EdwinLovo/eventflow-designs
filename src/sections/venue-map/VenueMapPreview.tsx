import data from '@/../product/sections/venue-map/data.json'
import { VenueMap } from './components/VenueMap'

export default function VenueMapPreview() {
  return (
    <div className="min-h-screen bg-background px-4 sm:px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground">Venues</h2>
          <p className="text-sm text-muted-foreground mt-1">Click a pin to see venue details and get directions.</p>
        </div>
        <VenueMap
          venues={data.venues}
          onVenueClick={(id) => console.log('Venue clicked:', id)}
        />
      </div>
    </div>
  )
}
