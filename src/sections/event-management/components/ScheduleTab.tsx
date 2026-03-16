import { useState } from 'react'
import { Plus, Pencil, Trash2, Clock, MapPin, CalendarX } from 'lucide-react'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog'
import type { ScheduleItem, Venue } from '@/../product/sections/event-management/types'

const TRACK_COLORS: Record<string, string> = {
  Keynote:    'bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400',
  AI:         'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400',
  Founders:   'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  Networking: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
  Design:     'bg-pink-50 text-pink-700 dark:bg-pink-500/10 dark:text-pink-400',
}

function trackColor(track: string) {
  return TRACK_COLORS[track] ?? 'bg-muted text-muted-foreground'
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

interface ScheduleTabProps {
  items: ScheduleItem[]
  venues: Venue[]
  onAdd?: () => void
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
}

interface SessionFormProps {
  open: boolean
  item?: ScheduleItem | null
  venues: Venue[]
  onClose: () => void
  onSave: (data: Partial<ScheduleItem>) => void
}

function SessionFormModal({ open, item, venues, onClose, onSave }: SessionFormProps) {
  const [form, setForm] = useState({
    title: item?.title ?? '',
    venueId: item?.venueId ?? '',
    startTime: item?.startTime ? item.startTime.slice(0, 16) : '',
    endTime: item?.endTime ? item.endTime.slice(0, 16) : '',
    track: item?.track ?? '',
    capacity: item?.capacity ? String(item.capacity) : '',
    speakerName: item?.speakerName ?? '',
    speakerTitle: item?.speakerTitle ?? '',
  })

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((p) => ({ ...p, [field]: e.target.value }))

  const inputClass = 'w-full px-3 py-2 text-sm rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors'
  const labelClass = 'block text-sm font-medium text-foreground mb-1.5'

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{item ? 'Edit Session' : 'Add Session'}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-1">
          <div>
            <label className={labelClass}>Title</label>
            <input className={inputClass} placeholder="Session title" value={form.title} onChange={set('title')} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Start time</label>
              <input type="datetime-local" className={inputClass} value={form.startTime} onChange={set('startTime')} />
            </div>
            <div>
              <label className={labelClass}>End time</label>
              <input type="datetime-local" className={inputClass} value={form.endTime} onChange={set('endTime')} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Venue</label>
            <select className={inputClass} value={form.venueId} onChange={set('venueId')}>
              <option value="">No venue assigned</option>
              {venues.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Track <span className="text-muted-foreground font-normal">(optional)</span></label>
              <input className={inputClass} placeholder="e.g. AI, Founders" value={form.track} onChange={set('track')} />
            </div>
            <div>
              <label className={labelClass}>Capacity <span className="text-muted-foreground font-normal">(optional)</span></label>
              <input type="number" className={inputClass} placeholder="Unlimited" value={form.capacity} onChange={set('capacity')} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Speaker name <span className="text-muted-foreground font-normal">(optional)</span></label>
              <input className={inputClass} placeholder="Full name" value={form.speakerName} onChange={set('speakerName')} />
            </div>
            <div>
              <label className={labelClass}>Speaker title <span className="text-muted-foreground font-normal">(optional)</span></label>
              <input className={inputClass} placeholder="Role, Company" value={form.speakerTitle} onChange={set('speakerTitle')} />
            </div>
          </div>
        </div>
        <DialogFooter>
          <button onClick={onClose} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">Cancel</button>
          <button
            disabled={!form.title}
            onClick={() => { onSave(form); onClose() }}
            className="px-4 py-2 text-sm font-medium bg-amber-500 hover:bg-amber-600 text-white rounded-md transition-colors disabled:opacity-50"
          >
            {item ? 'Save changes' : 'Add session'}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function ScheduleTab({ items, venues, onAdd, onEdit, onDelete }: ScheduleTabProps) {
  const [modalItem, setModalItem] = useState<ScheduleItem | null | 'new'>('new' as never)
  const [modalOpen, setModalOpen] = useState(false)

  const openCreate = () => { setModalItem(null); setModalOpen(true); onAdd?.() }
  const openEdit = (item: ScheduleItem) => { setModalItem(item); setModalOpen(true) }

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground">{items.length} session{items.length !== 1 ? 's' : ''}</p>
        <button onClick={openCreate} className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-amber-500 hover:bg-amber-600 text-white rounded-md transition-colors">
          <Plus className="w-3.5 h-3.5" strokeWidth={2} />
          Add Session
        </button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-12 flex flex-col items-center text-center">
          <CalendarX className="w-8 h-8 text-muted-foreground mb-3" strokeWidth={1.5} />
          <p className="text-sm font-medium text-foreground mb-1">No sessions yet</p>
          <p className="text-xs text-muted-foreground">Add your first session to build the schedule.</p>
        </div>
      ) : (
        <div className="rounded-lg border border-border overflow-hidden bg-card">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide">Session</th>
                <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide">Time</th>
                <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide hidden md:table-cell">Venue</th>
                <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide hidden sm:table-cell">Track</th>
                <th className="px-4 py-2.5 w-16" />
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="group border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    {item.speakerName && (
                      <p className="text-xs text-muted-foreground mt-0.5">{item.speakerName}{item.speakerTitle ? ` · ${item.speakerTitle}` : ''}</p>
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3 shrink-0" strokeWidth={1.5} />
                      {formatTime(item.startTime)} – {formatTime(item.endTime)}
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    {item.venueName && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3 shrink-0" strokeWidth={1.5} />
                        {item.venueName}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    {item.track && (
                      <span className={`inline-flex px-2 py-0.5 rounded-md text-xs font-medium ${trackColor(item.track)}`}>
                        {item.track}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => { openEdit(item); onEdit?.(item.id) }} className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                        <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                      <button onClick={() => onDelete?.(item.id)} className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <SessionFormModal
        open={modalOpen}
        item={modalItem && modalItem !== 'new' ? modalItem as ScheduleItem : null}
        venues={venues}
        onClose={() => setModalOpen(false)}
        onSave={(data) => console.log('Save session:', data)}
      />
    </>
  )
}
