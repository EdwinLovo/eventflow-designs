import { useState } from 'react'
import { Plus, Pencil, Trash2, MapPin } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import type { Venue } from '@/../product/sections/event-management/types'

interface VenuesTabProps {
  venues: Venue[]
  onAdd?: () => void
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
}

interface VenueFormProps {
  open: boolean
  venue?: Venue | null
  onClose: () => void
  onSave: (data: Partial<Venue>) => void
}

function VenueFormModal({ open, venue, onClose, onSave }: VenueFormProps) {
  const [form, setForm] = useState({
    name: venue?.name ?? '',
    address: venue?.address ?? '',
    latitude: venue?.latitude ? String(venue.latitude) : '',
    longitude: venue?.longitude ? String(venue.longitude) : '',
  })
  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [field]: e.target.value }))

  const inputClass = 'w-full px-3 py-2 text-sm rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors'
  const labelClass = 'block text-sm font-medium text-foreground mb-1.5'

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{venue ? 'Edit Venue' : 'Add Venue'}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-1">
          <div>
            <label className={labelClass}>Venue name</label>
            <input className={inputClass} placeholder="e.g. The Beehive" value={form.name} onChange={set('name')} />
          </div>
          <div>
            <label className={labelClass}>Address</label>
            <input className={inputClass} placeholder="Street address, City, State ZIP" value={form.address} onChange={set('address')} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Latitude</label>
              <input type="number" step="any" className={inputClass} placeholder="40.7608" value={form.latitude} onChange={set('latitude')} />
            </div>
            <div>
              <label className={labelClass}>Longitude</label>
              <input type="number" step="any" className={inputClass} placeholder="-111.8910" value={form.longitude} onChange={set('longitude')} />
            </div>
          </div>
        </div>
        <DialogFooter>
          <button onClick={onClose} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">Cancel</button>
          <button
            disabled={!form.name || !form.address}
            onClick={() => { onSave(form); onClose() }}
            className="px-4 py-2 text-sm font-medium bg-amber-500 hover:bg-amber-600 text-white rounded-md transition-colors disabled:opacity-50"
          >
            {venue ? 'Save changes' : 'Add venue'}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function VenuesTab({ venues, onAdd, onEdit, onDelete }: VenuesTabProps) {
  const [modalVenue, setModalVenue] = useState<Venue | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground">{venues.length} venue{venues.length !== 1 ? 's' : ''}</p>
        <button
          onClick={() => { setModalVenue(null); setModalOpen(true); onAdd?.() }}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-amber-500 hover:bg-amber-600 text-white rounded-md transition-colors"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={2} />
          Add Venue
        </button>
      </div>

      {venues.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-12 flex flex-col items-center text-center">
          <MapPin className="w-8 h-8 text-muted-foreground mb-3" strokeWidth={1.5} />
          <p className="text-sm font-medium text-foreground mb-1">No venues yet</p>
          <p className="text-xs text-muted-foreground">Add venues to assign sessions and show the map.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {venues.map((venue) => (
            <div key={venue.id} className="group flex items-center gap-3 p-4 rounded-lg border border-border bg-card hover:bg-muted/30 transition-colors">
              <div className="w-8 h-8 rounded-md bg-amber-50 dark:bg-amber-500/10 border border-amber-100 dark:border-amber-500/20 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-amber-600 dark:text-amber-400" strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{venue.name}</p>
                <p className="text-xs text-muted-foreground truncate">{venue.address}</p>
              </div>
              <p className="text-xs text-muted-foreground tabular-nums hidden sm:block">
                {venue.latitude.toFixed(4)}, {venue.longitude.toFixed(4)}
              </p>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => { setModalVenue(venue); setModalOpen(true); onEdit?.(venue.id) }}
                  className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
                <button
                  onClick={() => onDelete?.(venue.id)}
                  className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <VenueFormModal
        open={modalOpen}
        venue={modalVenue}
        onClose={() => setModalOpen(false)}
        onSave={(data) => console.log('Save venue:', data)}
      />
    </>
  )
}
