import { useState, useMemo } from 'react'
import { Clock, MapPin, List, LayoutGrid } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import type { PublicScheduleItem, PublicVenue, ScheduleView } from '@/../product/sections/public-event-page/types'

const TRACK_COLORS: Record<string, string> = {
  Keynote:     'bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-400',
  AI:          'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400',
  Founders:    'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
  Networking:  'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
  Design:      'bg-pink-100 text-pink-700 dark:bg-pink-500/15 dark:text-pink-400',
  Engineering: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-400',
}
function trackColor(track: string) {
  return TRACK_COLORS[track] ?? 'bg-muted text-muted-foreground'
}
function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}
function formatDay(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}
function dayKey(iso: string) {
  return iso.slice(0, 10)
}

interface ScheduleSectionProps {
  items: PublicScheduleItem[]
  venues: PublicVenue[]
  view?: ScheduleView
  onViewChange?: (view: ScheduleView) => void
}

function SessionCard({ item }: { item: PublicScheduleItem }) {
  return (
    <div className="group flex gap-4 p-4 rounded-lg border border-border bg-card hover:bg-muted/30 transition-colors">
      <div className="w-20 shrink-0 text-right">
        <p className="text-xs font-medium text-foreground">{formatTime(item.startTime)}</p>
        <p className="text-xs text-muted-foreground">{formatTime(item.endTime)}</p>
      </div>
      <Separator orientation="vertical" className="h-auto" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground leading-snug">{item.title}</p>
        {item.speakerName && (
          <p className="text-xs text-muted-foreground mt-0.5">
            {item.speakerName}{item.speakerTitle ? ` · ${item.speakerTitle}` : ''}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3" strokeWidth={1.5} />
            {item.venueName}
          </span>
          {item.track && (
            <Badge variant="outline" className={`border-0 ${trackColor(item.track)}`}>
              {item.track}
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}

function ListView({ items }: { items: PublicScheduleItem[] }) {
  const grouped = useMemo(() => {
    const map = new Map<string, PublicScheduleItem[]>()
    for (const item of [...items].sort((a, b) => a.startTime.localeCompare(b.startTime))) {
      const key = dayKey(item.startTime)
      if (!map.has(key)) map.set(key, [])
      map.get(key)!.push(item)
    }
    return Array.from(map.entries())
  }, [items])

  return (
    <div className="space-y-8">
      {grouped.map(([day, sessions]) => (
        <div key={day}>
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Badge variant="outline" className="gap-1.5 border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400">
              <Clock className="w-3 h-3" strokeWidth={1.5} />
              {formatDay(day + 'T12:00:00')}
            </Badge>
          </h3>
          <div className="space-y-2">
            {sessions.map((item) => <SessionCard key={item.id} item={item} />)}
          </div>
        </div>
      ))}
    </div>
  )
}

function GridView({ items, venues }: { items: PublicScheduleItem[]; venues: PublicVenue[] }) {
  const days = useMemo(() => {
    const set = new Set(items.map((i) => dayKey(i.startTime)))
    return Array.from(set).sort()
  }, [items])

  const [activeDay, setActiveDay] = useState(days[0])
  const dayItems = items.filter((i) => dayKey(i.startTime) === activeDay)
    .sort((a, b) => a.startTime.localeCompare(b.startTime))

  return (
    <div>
      {/* Day selector */}
      {days.length > 1 && (
        <div className="flex gap-1 mb-4 overflow-x-auto">
          {days.map((d) => (
            <Button
              key={d}
              size="sm"
              variant={activeDay === d ? 'default' : 'ghost'}
              className={activeDay === d ? 'bg-amber-500 hover:bg-amber-600 text-white whitespace-nowrap' : 'whitespace-nowrap'}
              onClick={() => setActiveDay(d)}
            >
              {new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </Button>
          ))}
        </div>
      )}

      {/* Venue columns grid */}
      <div className="overflow-x-auto rounded-lg border border-border">
        <div className="min-w-max">
          {/* Header row */}
          <div className="grid border-b border-border bg-muted/30" style={{ gridTemplateColumns: `80px repeat(${venues.length}, 200px)` }}>
            <div className="p-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Time</div>
            {venues.map((v) => (
              <div key={v.id} className="p-3 border-l border-border">
                <p className="text-xs font-semibold text-foreground">{v.name}</p>
              </div>
            ))}
          </div>
          {/* Session rows */}
          {dayItems.map((item) => (
            <div
              key={item.id}
              className="grid border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
              style={{ gridTemplateColumns: `80px repeat(${venues.length}, 200px)` }}
            >
              <div className="p-3 text-xs text-muted-foreground">
                <p className="font-medium">{formatTime(item.startTime)}</p>
                <p>{formatTime(item.endTime)}</p>
              </div>
              {venues.map((v) => (
                <div key={v.id} className="p-3 border-l border-border">
                  {item.venueId === v.id && (
                    <div>
                      <p className="text-xs font-semibold text-foreground leading-snug">{item.title}</p>
                      {item.speakerName && (
                        <p className="text-[10px] text-muted-foreground mt-0.5">{item.speakerName}</p>
                      )}
                      {item.track && (
                        <Badge variant="outline" className={`mt-1.5 border-0 text-[10px] ${trackColor(item.track)}`}>
                          {item.track}
                        </Badge>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ScheduleSection({ items, venues, view = 'list', onViewChange }: ScheduleSectionProps) {
  const [filterDay, setFilterDay] = useState<string>('all')
  const [filterVenue, setFilterVenue] = useState<string>('all')
  const [filterTrack, setFilterTrack] = useState<string>('all')

  const days = useMemo(() => Array.from(new Set(items.map((i) => dayKey(i.startTime)))).sort(), [items])
  const tracks = useMemo(() => Array.from(new Set(items.map((i) => i.track).filter(Boolean))).sort() as string[], [items])

  const filtered = useMemo(() => items.filter((item) => {
    if (filterDay !== 'all' && dayKey(item.startTime) !== filterDay) return false
    if (filterVenue !== 'all' && item.venueId !== filterVenue) return false
    if (filterTrack !== 'all' && item.track !== filterTrack) return false
    return true
  }), [items, filterDay, filterVenue, filterTrack])

  const selectClass = 'h-9 px-3 text-sm rounded-md border border-border bg-background text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:border-ring transition-colors'

  return (
    <section className="px-4 sm:px-6 py-8 max-w-4xl mx-auto border-t border-border">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <h2 className="text-lg font-semibold text-foreground">Schedule</h2>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Day filter */}
          <select className={selectClass} value={filterDay} onChange={(e) => setFilterDay(e.target.value)}>
            <option value="all">All days</option>
            {days.map((d) => (
              <option key={d} value={d}>
                {new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </option>
            ))}
          </select>

          {/* Venue filter */}
          <select className={selectClass} value={filterVenue} onChange={(e) => setFilterVenue(e.target.value)}>
            <option value="all">All venues</option>
            {venues.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
          </select>

          {/* Track filter */}
          <select className={selectClass} value={filterTrack} onChange={(e) => setFilterTrack(e.target.value)}>
            <option value="all">All tracks</option>
            {tracks.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>

          {/* View toggle */}
          <div className="flex rounded-md border border-border overflow-hidden">
            <Button
              variant={view === 'list' ? 'secondary' : 'ghost'}
              size="sm"
              className="rounded-none border-0"
              onClick={() => onViewChange?.('list')}
              title="List view"
            >
              <List strokeWidth={1.5} />
            </Button>
            <Separator orientation="vertical" />
            <Button
              variant={view === 'grid' ? 'secondary' : 'ghost'}
              size="sm"
              className="rounded-none border-0"
              onClick={() => onViewChange?.('grid')}
              title="Grid view"
            >
              <LayoutGrid strokeWidth={1.5} />
            </Button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-10">No sessions match the current filters.</p>
      ) : view === 'list' ? (
        <ListView items={filtered} />
      ) : (
        <GridView items={filtered} venues={venues} />
      )}
    </section>
  )
}
