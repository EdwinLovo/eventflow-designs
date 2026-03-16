import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import type { Event, Visibility, TicketType } from '@/../product/sections/event-management/types'

interface EventFormModalProps {
  open: boolean
  event?: Event | null
  onClose?: () => void
  onSave?: (data: Partial<Event>) => void
}

interface FormState {
  name: string
  description: string
  startDate: string
  endDate: string
  visibility: Visibility
  ticketType: TicketType
  ticketPrice: string
}

function toDateInput(iso: string): string {
  return iso ? iso.slice(0, 10) : ''
}

export function EventFormModal({ open, event, onClose, onSave }: EventFormModalProps) {
  const isEditing = !!event

  const [form, setForm] = useState<FormState>({
    name: event?.name ?? '',
    description: event?.description ?? '',
    startDate: toDateInput(event?.startDate ?? ''),
    endDate: toDateInput(event?.endDate ?? ''),
    visibility: event?.visibility ?? 'public',
    ticketType: event?.ticketType ?? 'free',
    ticketPrice: event?.ticketPriceCents ? String(event.ticketPriceCents / 100) : '',
  })

  const set = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSave = () => {
    onSave?.({
      name: form.name,
      description: form.description,
      startDate: form.startDate,
      endDate: form.endDate,
      visibility: form.visibility,
      ticketType: form.ticketType,
      ticketPriceCents:
        form.ticketType === 'paid' && form.ticketPrice
          ? Math.round(parseFloat(form.ticketPrice) * 100)
          : null,
    })
    onClose?.()
  }

  const inputClass =
    'w-full px-3 py-2 text-sm rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors'
  const labelClass = 'block text-sm font-medium text-foreground mb-1.5'

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose?.()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Event' : 'New Event'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-1">
          {/* Name */}
          <div>
            <label className={labelClass}>Event name</label>
            <input
              className={inputClass}
              placeholder="e.g. Utah Tech Week 2026"
              value={form.name}
              onChange={set('name')}
            />
          </div>

          {/* Description */}
          <div>
            <label className={labelClass}>Description</label>
            <textarea
              className={`${inputClass} resize-none`}
              rows={3}
              placeholder="A short description of the event…"
              value={form.description}
              onChange={set('description')}
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Start date</label>
              <input
                type="date"
                className={inputClass}
                value={form.startDate}
                onChange={set('startDate')}
              />
            </div>
            <div>
              <label className={labelClass}>End date</label>
              <input
                type="date"
                className={inputClass}
                value={form.endDate}
                onChange={set('endDate')}
              />
            </div>
          </div>

          {/* Visibility */}
          <div>
            <label className={labelClass}>Visibility</label>
            <div className="flex rounded-md border border-input overflow-hidden">
              {(['public', 'private'] as Visibility[]).map((v) => (
                <button
                  key={v}
                  onClick={() => setForm((p) => ({ ...p, visibility: v }))}
                  className={[
                    'flex-1 py-2 text-sm font-medium capitalize transition-colors',
                    form.visibility === v
                      ? 'bg-foreground text-background'
                      : 'bg-background text-muted-foreground hover:bg-muted',
                  ].join(' ')}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Ticket type */}
          <div>
            <label className={labelClass}>Ticket type</label>
            <div className="flex rounded-md border border-input overflow-hidden">
              {(['free', 'paid'] as TicketType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setForm((p) => ({ ...p, ticketType: t }))}
                  className={[
                    'flex-1 py-2 text-sm font-medium capitalize transition-colors',
                    form.ticketType === t
                      ? 'bg-foreground text-background'
                      : 'bg-background text-muted-foreground hover:bg-muted',
                  ].join(' ')}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Ticket price — only shown when paid */}
          {form.ticketType === 'paid' && (
            <div>
              <label className={labelClass}>Ticket price (USD)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">$</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className={`${inputClass} pl-7`}
                  placeholder="25.00"
                  value={form.ticketPrice}
                  onChange={set('ticketPrice')}
                />
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!form.name || !form.startDate || !form.endDate}
            className="px-4 py-2 text-sm font-medium bg-amber-500 hover:bg-amber-600 text-white rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isEditing ? 'Save changes' : 'Create event'}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
