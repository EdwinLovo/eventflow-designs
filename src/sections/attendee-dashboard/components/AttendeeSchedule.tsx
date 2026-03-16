import { useState, useMemo } from 'react'
import { Clock, MapPin, List, LayoutGrid, Plus, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import type {
  AttendeeScheduleItem,
  AttendeeVenue,
  ScheduleView,
  AgendaFilter,
  CapacityStatus,
} from '@/../product/sections/attendee-dashboard/types'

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

interface CapacityBadgeProps {
  status: CapacityStatus
  spotsRemaining?: number | null
}
function CapacityBadge({ status, spotsRemaining }: CapacityBadgeProps) {
  if (status === 'available') return null
  if (status === 'full') {
    return (
      <Badge variant="outline" className="border-0 bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400 text-[10px]">
        Full
      </Badge>
    )
  }
  return (
    <Badge variant="outline" className="border-0 bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400 text-[10px]">
      {spotsRemaining} spot{spotsRemaining === 1 ? '' : 's'} left
    </Badge>
  )
}

interface AgendaButtonProps {
  item: AttendeeScheduleItem
  isInAgenda: boolean
  onAdd?: () => void
  onRemove?: () => void
}
function AgendaButton({ item, isInAgenda, onAdd, onRemove }: AgendaButtonProps) {
  const [hovered, setHovered] = useState(false)

  if (item.isFull && !isInAgenda) {
    return (
      <Button variant="outline" size="sm" disabled className="shrink-0">
        Full
      </Button>
    )
  }
  if (isInAgenda) {
    return (
      <Button
        size="sm"
        className={[
          'shrink-0 transition-colors',
          hovered ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-amber-500 hover:bg-amber-600 text-white',
        ].join(' ')}
        onClick={onRemove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {hovered ? 'Remove' : <><Check className="w-3.5 h-3.5" strokeWidth={2.5} />Added</>}
      </Button>
    )
  }
  return (
    <Button
      variant="outline"
      size="sm"
      className="shrink-0 hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400"
      onClick={onAdd}
    >
      <Plus className="w-3.5 h-3.5" strokeWidth={2} />
      Add
    </Button>
  )
}

interface SessionCardProps {
  item: AttendeeScheduleItem
  isInAgenda: boolean
  onAdd?: () => void
  onRemove?: () => void
}
function SessionCard({ item, isInAgenda, onAdd, onRemove }: SessionCardProps) {
  return (
    <div className={[
      'flex items-stretch gap-4 p-4 rounded-lg border transition-colors',
      isInAgenda
        ? 'border-amber-200 dark:border-amber-500/30 bg-amber-50/50 dark:bg-amber-500/5'
        : 'border-border bg-card hover:bg-muted/30',
    ].join(' ')}>
      {/* Time */}
      <div className="w-20 shrink-0 text-right pt-0.5">
        <p className="text-xs font-medium text-foreground">{formatTime(item.startTime)}</p>
        <p className="text-xs text-muted-foreground">{formatTime(item.endTime)}</p>
      </div>

      {/* Vertical divider */}
      <div className="w-px self-stretch bg-border shrink-0" />

      {/* Content */}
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
          <CapacityBadge status={item.capacityStatus} spotsRemaining={item.spotsRemaining} />
        </div>
      </div>

      {/* Add/remove button */}
      <div className="shrink-0 self-center">
        <AgendaButton item={item} isInAgenda={isInAgenda} onAdd={onAdd} onRemove={onRemove} />
      </div>
    </div>
  )
}

interface ListViewProps {
  items: AttendeeScheduleItem[]
  agendaItemIds: string[]
  onAdd?: (id: string) => void
  onRemove?: (id: string) => void
}
function ListView({ items, agendaItemIds, onAdd, onRemove }: ListViewProps) {
  const grouped = useMemo(() => {
    const map = new Map<string, AttendeeScheduleItem[]>()
    for (const item of [...items].sort((a, b) => a.startTime.localeCompare(b.startTime))) {
      const key = dayKey(item.startTime)
      if (!map.has(key)) map.set(key, [])
      map.get(key)!.push(item)
    }
    return Array.from(map.entries())
  }, [items])

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-sm font-medium text-foreground mb-1">No sessions yet</p>
        <p className="text-xs text-muted-foreground">Switch to "All sessions" and add sessions to build your agenda.</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {grouped.map(([day, sessions]) => (
        <div key={day}>
          <h3 className="text-sm font-semibold text-foreground mb-3">
            <Badge variant="outline" className="gap-1.5 border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400">
              <Clock className="w-3 h-3" strokeWidth={1.5} />
              {formatDay(day + 'T12:00:00')}
            </Badge>
          </h3>
          <div className="space-y-2">
            {sessions.map((item) => (
              <SessionCard
                key={item.id}
                item={item}
                isInAgenda={agendaItemIds.includes(item.id)}
                onAdd={() => onAdd?.(item.id)}
                onRemove={() => onRemove?.(item.id)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

interface GridViewProps {
  items: AttendeeScheduleItem[]
  venues: AttendeeVenue[]
  agendaItemIds: string[]
  onAdd?: (id: string) => void
  onRemove?: (id: string) => void
}
function GridView({ items, venues, agendaItemIds, onAdd, onRemove }: GridViewProps) {
  const days = useMemo(() => {
    const set = new Set(items.map((i) => dayKey(i.startTime)))
    return Array.from(set).sort()
  }, [items])

  const [activeDay, setActiveDay] = useState(days[0] ?? '')
  const dayItems = items
    .filter((i) => dayKey(i.startTime) === activeDay)
    .sort((a, b) => a.startTime.localeCompare(b.startTime))

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-sm font-medium text-foreground mb-1">No sessions yet</p>
        <p className="text-xs text-muted-foreground">Switch to "All sessions" and add sessions to build your agenda.</p>
      </div>
    )
  }

  return (
    <div>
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
      <div className="overflow-x-auto rounded-lg border border-border">
        <div className="min-w-max">
          <div className="grid border-b border-border bg-muted/30" style={{ gridTemplateColumns: `80px repeat(${venues.length}, 220px)` }}>
            <div className="p-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Time</div>
            {venues.map((v) => (
              <div key={v.id} className="p-3 border-l border-border">
                <p className="text-xs font-semibold text-foreground">{v.name}</p>
              </div>
            ))}
          </div>
          {dayItems.map((item) => (
            <div
              key={item.id}
              className="grid border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
              style={{ gridTemplateColumns: `80px repeat(${venues.length}, 220px)` }}
            >
              <div className="p-3 text-xs text-muted-foreground">
                <p className="font-medium">{formatTime(item.startTime)}</p>
                <p>{formatTime(item.endTime)}</p>
              </div>
              {venues.map((v) => (
                <div key={v.id} className="p-3 border-l border-border">
                  {item.venueId === v.id && (
                    <div className="flex flex-col gap-1.5">
                      <p className="text-xs font-semibold text-foreground leading-snug">{item.title}</p>
                      {item.speakerName && (
                        <p className="text-[10px] text-muted-foreground">{item.speakerName}</p>
                      )}
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {item.track && (
                          <Badge variant="outline" className={`border-0 text-[10px] ${trackColor(item.track)}`}>
                            {item.track}
                          </Badge>
                        )}
                        <CapacityBadge status={item.capacityStatus} spotsRemaining={item.spotsRemaining} />
                      </div>
                      <AgendaButton
                        item={item}
                        isInAgenda={agendaItemIds.includes(item.id)}
                        onAdd={() => onAdd?.(item.id)}
                        onRemove={() => onRemove?.(item.id)}
                      />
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

interface AttendeeScheduleProps {
  items: AttendeeScheduleItem[]
  venues: AttendeeVenue[]
  agendaItemIds: string[]
  scheduleView?: ScheduleView
  agendaFilter?: AgendaFilter
  onAddToAgenda?: (sessionId: string) => void
  onRemoveFromAgenda?: (sessionId: string) => void
  onScheduleViewChange?: (view: ScheduleView) => void
  onAgendaFilterChange?: (filter: AgendaFilter) => void
}

export function AttendeeSchedule({
  items,
  venues,
  agendaItemIds,
  scheduleView = 'list',
  agendaFilter = 'all',
  onAddToAgenda,
  onRemoveFromAgenda,
  onScheduleViewChange,
  onAgendaFilterChange,
}: AttendeeScheduleProps) {
  const [filterDay, setFilterDay] = useState<string>('all')
  const [filterVenue, setFilterVenue] = useState<string>('all')
  const [filterTrack, setFilterTrack] = useState<string>('all')

  const days = useMemo(() => Array.from(new Set(items.map((i) => dayKey(i.startTime)))).sort(), [items])
  const tracks = useMemo(() => Array.from(new Set(items.map((i) => i.track).filter(Boolean))).sort() as string[], [items])

  const filtered = useMemo(() => items.filter((item) => {
    if (agendaFilter === 'my-agenda' && !agendaItemIds.includes(item.id)) return false
    if (filterDay !== 'all' && dayKey(item.startTime) !== filterDay) return false
    if (filterVenue !== 'all' && item.venueId !== filterVenue) return false
    if (filterTrack !== 'all' && item.track !== filterTrack) return false
    return true
  }), [items, agendaFilter, agendaItemIds, filterDay, filterVenue, filterTrack])

  const selectClass = 'h-9 px-3 text-sm rounded-md border border-border bg-background text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:border-ring transition-colors'
  const agendaCount = agendaItemIds.length

  return (
    <section className="px-4 sm:px-6 py-8 max-w-4xl mx-auto border-t border-border">
      <div className="flex flex-col gap-3 mb-6">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          {/* All sessions / My agenda segmented toggle */}
          <div className="flex rounded-md border border-border overflow-hidden">
            <Button
              variant={agendaFilter === 'all' ? 'secondary' : 'ghost'}
              className="rounded-none border-0"
              onClick={() => onAgendaFilterChange?.('all')}
            >
              All sessions
            </Button>
            <Separator orientation="vertical" />
            <Button
              variant={agendaFilter === 'my-agenda' ? 'secondary' : 'ghost'}
              className="rounded-none border-0 gap-2"
              onClick={() => onAgendaFilterChange?.('my-agenda')}
            >
              My agenda
              {agendaCount > 0 && (
                <span className={[
                  'inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold shrink-0',
                  agendaFilter === 'my-agenda'
                    ? 'bg-amber-500 text-white'
                    : 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400',
                ].join(' ')}>
                  {agendaCount}
                </span>
              )}
            </Button>
          </div>

          {/* Filters + view toggle */}
          <div className="flex items-center gap-2 flex-wrap">
            <select className={selectClass} value={filterDay} onChange={(e) => setFilterDay(e.target.value)}>
              <option value="all">All days</option>
              {days.map((d) => (
                <option key={d} value={d}>
                  {new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </option>
              ))}
            </select>

            <select className={selectClass} value={filterVenue} onChange={(e) => setFilterVenue(e.target.value)}>
              <option value="all">All venues</option>
              {venues.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
            </select>

            <select className={selectClass} value={filterTrack} onChange={(e) => setFilterTrack(e.target.value)}>
              <option value="all">All tracks</option>
              {tracks.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>

            {/* List/grid toggle */}
            <div className="flex rounded-md border border-border overflow-hidden">
              <Button
                variant={scheduleView === 'list' ? 'secondary' : 'ghost'}
                size="sm"
                className="rounded-none border-0"
                onClick={() => onScheduleViewChange?.('list')}
                title="List view"
              >
                <List strokeWidth={1.5} />
              </Button>
              <Separator orientation="vertical" />
              <Button
                variant={scheduleView === 'grid' ? 'secondary' : 'ghost'}
                size="sm"
                className="rounded-none border-0"
                onClick={() => onScheduleViewChange?.('grid')}
                title="Grid view"
              >
                <LayoutGrid strokeWidth={1.5} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {scheduleView === 'list' ? (
        <ListView
          items={filtered}
          agendaItemIds={agendaItemIds}
          onAdd={onAddToAgenda}
          onRemove={onRemoveFromAgenda}
        />
      ) : (
        <GridView
          items={filtered}
          venues={venues}
          agendaItemIds={agendaItemIds}
          onAdd={onAddToAgenda}
          onRemove={onRemoveFromAgenda}
        />
      )}
    </section>
  )
}
