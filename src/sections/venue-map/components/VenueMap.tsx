import { useState } from 'react'
import { X, MapPin, ExternalLink } from 'lucide-react'
import type { VenueMapProps, VenueMapVenue } from '@/../product/sections/venue-map/types'

// SVG placeholder — replaced by Mapbox GL JS in production
function MapPlaceholder({
  venues,
  activeVenueId,
  onPinClick,
  onDismiss,
}: {
  venues: VenueMapVenue[]
  activeVenueId: string | null
  onPinClick: (venue: VenueMapVenue, xFrac: number, yFrac: number) => void
  onDismiss: () => void
}) {
  if (venues.length === 0) return null

  const PADDING = 0.018
  const lats = venues.map((v) => v.latitude)
  const lngs = venues.map((v) => v.longitude)
  const minLat = Math.min(...lats) - PADDING
  const maxLat = Math.max(...lats) + PADDING
  const minLng = Math.min(...lngs) - PADDING
  const maxLng = Math.max(...lngs) + PADDING

  const W = 800
  const H = 400
  const toX = (lng: number) => ((lng - minLng) / (maxLng - minLng)) * (W - 80) + 40
  const toY = (lat: number) => (1 - (lat - minLat) / (maxLat - minLat)) * (H - 80) + 40

  const PIN_COLORS = ['#F59E0B', '#3B82F6', '#10B981', '#8B5CF6', '#EF4444']

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-full"
      onClick={onDismiss}
      aria-label="Venue map"
      style={{ display: 'block', cursor: 'default' }}
    >
      {/* Grid lines */}
      {Array.from({ length: 6 }).map((_, i) => (
        <line
          key={`h${i}`}
          x1="0" y1={(H / 5) * i} x2={W} y2={(H / 5) * i}
          stroke="currentColor" strokeWidth="0.5"
          className="text-zinc-200 dark:text-zinc-800"
        />
      ))}
      {Array.from({ length: 9 }).map((_, i) => (
        <line
          key={`v${i}`}
          x1={(W / 8) * i} y1="0" x2={(W / 8) * i} y2={H}
          stroke="currentColor" strokeWidth="0.5"
          className="text-zinc-200 dark:text-zinc-800"
        />
      ))}

      {/* Connection lines between venues */}
      {venues.length > 1 && venues.map((v, i) => {
        if (i === venues.length - 1) return null
        const next = venues[i + 1]
        return (
          <line
            key={`conn-${i}`}
            x1={toX(v.longitude)} y1={toY(v.latitude)}
            x2={toX(next.longitude)} y2={toY(next.latitude)}
            stroke="#F59E0B" strokeWidth="1.5"
            strokeDasharray="5 4" opacity="0.3"
          />
        )
      })}

      {/* Venue pins */}
      {venues.map((v, i) => {
        const x = toX(v.longitude)
        const y = toY(v.latitude)
        const color = PIN_COLORS[i % PIN_COLORS.length]
        const isActive = v.id === activeVenueId

        return (
          <g
            key={v.id}
            style={{ cursor: 'pointer' }}
            onClick={(e) => {
              e.stopPropagation()
              onPinClick(v, x / W, y / H)
            }}
          >
            {/* Pulse ring for active pin */}
            {isActive && (
              <circle cx={x} cy={y} r="20" fill={color} fillOpacity="0.15" />
            )}

            {/* Outer glow ring */}
            <circle cx={x} cy={y} r="16" fill={color} fillOpacity={isActive ? 0.18 : 0.1} />

            {/* Pin body */}
            <circle cx={x} cy={y} r="10" fill={color} fillOpacity={isActive ? 1 : 0.85} />

            {/* Pin number */}
            <text
              x={x} y={y + 1}
              textAnchor="middle" dominantBaseline="middle"
              fontSize="10" fill="white" fontWeight="700"
              style={{ pointerEvents: 'none', userSelect: 'none' }}
            >
              {i + 1}
            </text>

            {/* Venue label */}
            <text
              x={x} y={y + 28}
              textAnchor="middle"
              fontSize="9.5"
              fill="currentColor"
              className="text-zinc-600 dark:text-zinc-400"
              fontWeight={isActive ? '600' : '500'}
              style={{ pointerEvents: 'none', userSelect: 'none' }}
            >
              {v.name.length > 15 ? v.name.slice(0, 15) + '…' : v.name}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function VenueMap({ venues, onVenueClick }: VenueMapProps) {
  const [activeVenueId, setActiveVenueId] = useState<string | null>(null)
  const [popupPos, setPopupPos] = useState<{ x: number; y: number } | null>(null)

  const activeVenue = venues.find((v) => v.id === activeVenueId) ?? null

  function handlePinClick(venue: VenueMapVenue, xFrac: number, yFrac: number) {
    if (activeVenueId === venue.id) {
      setActiveVenueId(null)
      setPopupPos(null)
      return
    }
    setActiveVenueId(venue.id)
    setPopupPos({ x: xFrac, y: yFrac })
    onVenueClick?.(venue.id)
  }

  function handleDismiss() {
    setActiveVenueId(null)
    setPopupPos(null)
  }

  if (venues.length === 0) return null

  return (
    <div className="relative w-full h-[360px] md:h-[440px] rounded-xl border border-border bg-zinc-50 dark:bg-zinc-950 overflow-hidden">
      <MapPlaceholder
        venues={venues}
        activeVenueId={activeVenueId}
        onPinClick={handlePinClick}
        onDismiss={handleDismiss}
      />

      {/* Venue popup */}
      {activeVenue && popupPos && (
        <div
          className="absolute z-10 w-56 bg-card border border-border rounded-lg shadow-lg p-3"
          style={{
            left: `clamp(8px, calc(${popupPos.x * 100}% - 112px), calc(100% - 232px))`,
            top: `clamp(8px, calc(${popupPos.y * 100}% - 120px), calc(100% - 130px))`,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <p className="text-sm font-semibold text-foreground leading-snug">{activeVenue.name}</p>
            <button
              onClick={handleDismiss}
              className="shrink-0 mt-0.5 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-start gap-1.5 mb-3">
            <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-muted-foreground" strokeWidth={1.5} />
            <p className="text-xs text-muted-foreground leading-snug">{activeVenue.address}</p>
          </div>

          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(activeVenue.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 hover:underline"
          >
            <ExternalLink className="w-3 h-3" />
            Get directions
          </a>
        </div>
      )}

      {/* Attribution */}
      <p className="absolute bottom-2 right-3 text-[10px] text-muted-foreground/50 pointer-events-none select-none">
        Mapbox GL JS in production
      </p>
    </div>
  )
}
