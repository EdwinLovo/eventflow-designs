import { MapPin } from 'lucide-react'
import type { AttendeeVenue } from '@/../product/sections/attendee-dashboard/types'

interface AttendeeVenueSectionProps {
  venues: AttendeeVenue[]
}

// Placeholder — Mapbox GL JS in production
function MapPlaceholder({ venues }: { venues: AttendeeVenue[] }) {
  if (venues.length === 0) return null

  const lats = venues.map((v) => v.latitude)
  const lngs = venues.map((v) => v.longitude)
  const minLat = Math.min(...lats) - 0.01
  const maxLat = Math.max(...lats) + 0.01
  const minLng = Math.min(...lngs) - 0.01
  const maxLng = Math.max(...lngs) + 0.01

  const toX = (lng: number) => ((lng - minLng) / (maxLng - minLng)) * 340 + 30
  const toY = (lat: number) => (1 - (lat - minLat) / (maxLat - minLat)) * 140 + 20

  const COLORS = ['#F59E0B', '#3B82F6', '#10B981']

  return (
    <div className="rounded-lg border border-border bg-slate-100 dark:bg-slate-900 overflow-hidden">
      <svg viewBox="0 0 400 180" className="w-full" aria-label="Venue map">
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`h${i}`} x1="0" y1={36 * i} x2="400" y2={36 * i} stroke="currentColor" strokeWidth="0.5" className="text-slate-200 dark:text-slate-800" />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={`v${i}`} x1={80 * i} y1="0" x2={80 * i} y2="180" stroke="currentColor" strokeWidth="0.5" className="text-slate-200 dark:text-slate-800" />
        ))}
        {venues.length > 1 && venues.map((v, i) => {
          if (i === venues.length - 1) return null
          const next = venues[i + 1]
          return (
            <line
              key={`line-${i}`}
              x1={toX(v.longitude)} y1={toY(v.latitude)}
              x2={toX(next.longitude)} y2={toY(next.latitude)}
              stroke="#F59E0B" strokeWidth="1" strokeDasharray="4 3" opacity="0.4"
            />
          )
        })}
        {venues.map((v, i) => {
          const x = toX(v.longitude)
          const y = toY(v.latitude)
          const color = COLORS[i % COLORS.length]
          return (
            <g key={v.id}>
              <circle cx={x} cy={y} r="16" fill={color} fillOpacity="0.12" />
              <circle cx={x} cy={y} r="8" fill={color} fillOpacity="0.9" />
              <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle" fontSize="9" fill="white" fontWeight="700">
                {i + 1}
              </text>
              <text x={x} y={y + 22} textAnchor="middle" fontSize="8.5" fill="currentColor" className="text-slate-700 dark:text-slate-300" fontWeight="500">
                {v.name.length > 12 ? v.name.slice(0, 12) + '…' : v.name}
              </text>
            </g>
          )
        })}
      </svg>
      <p className="text-center text-[10px] text-muted-foreground pb-2">
        Mapbox GL JS in production
      </p>
    </div>
  )
}

export function AttendeeVenueSection({ venues }: AttendeeVenueSectionProps) {
  if (venues.length === 0) return null

  const COLORS = ['bg-amber-500', 'bg-blue-500', 'bg-emerald-500']

  return (
    <section className="px-4 sm:px-6 py-8 max-w-4xl mx-auto border-t border-border">
      <h2 className="text-lg font-semibold text-foreground mb-5">Venues</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          {venues.map((venue, i) => (
            <div key={venue.id} className="flex items-start gap-3 p-4 rounded-lg border border-border bg-card">
              <div className={`w-7 h-7 rounded-full ${COLORS[i % COLORS.length]} flex items-center justify-center shrink-0 mt-0.5`}>
                <span className="text-xs font-bold text-white">{i + 1}</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{venue.name}</p>
                <div className="flex items-center gap-1 mt-0.5 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3 shrink-0" strokeWidth={1.5} />
                  {venue.address}
                </div>
              </div>
            </div>
          ))}
        </div>
        <MapPlaceholder venues={venues} />
      </div>
    </section>
  )
}
