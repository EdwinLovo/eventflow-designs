import { useState, useEffect } from 'react'
import { CheckCircle2, Mail, Ticket } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import type { PublicEvent, RegistrationModal as RegistrationModalData, RegistrationState } from '@/../product/sections/public-event-page/types'

interface RegistrationModalProps {
  isOpen: boolean
  event: PublicEvent
  modal: RegistrationModalData
  registrationState?: RegistrationState
  onSubmit?: (data: { name: string; email: string }) => void
  onClose?: () => void
}

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(0)}`
}

export function RegistrationModal({
  isOpen,
  event,
  modal,
  registrationState = 'idle',
  onSubmit,
  onClose,
}: RegistrationModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    if (isOpen) {
      setName('')
      setEmail('')
    }
  }, [isOpen])

  const isLoading = registrationState === 'loading'
  const isSuccess = registrationState === 'success'
  const isAlreadyRegistered = registrationState === 'already-registered'
  const showForm = registrationState === 'idle' || isLoading

  const isPaid = event.ticketType === 'paid' && event.ticketPriceCents
  const submitLabel = isLoading
    ? modal.states.loading.submitLabel
    : isPaid
    ? modal.states.idle.submitLabelPaid
    : modal.states.idle.submitLabel

  const canSubmit = name.trim().length > 0 && email.trim().includes('@') && !isLoading

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (canSubmit) onSubmit?.({ name: name.trim(), email: email.trim() })
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose?.() }}>
      <DialogContent className="sm:max-w-sm gap-0 p-0 overflow-hidden">

        {/* Success state */}
        {isSuccess && (
          <div className="p-6 flex flex-col items-center gap-4 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-500/15 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" strokeWidth={1.5} />
            </div>
            <div className="space-y-1">
              <DialogTitle>{modal.states.success.title}</DialogTitle>
              <p className="text-sm text-muted-foreground">{modal.states.success.message}</p>
            </div>
            <Button onClick={onClose} className="w-full bg-amber-500 hover:bg-amber-600 text-white">
              {modal.states.success.ctaLabel}
            </Button>
          </div>
        )}

        {/* Already registered state */}
        {isAlreadyRegistered && (
          <div className="p-6 flex flex-col items-center gap-4 text-center">
            <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-500/15 flex items-center justify-center">
              <Mail className="w-6 h-6 text-amber-600 dark:text-amber-400" strokeWidth={1.5} />
            </div>
            <div className="space-y-1">
              <DialogTitle>{modal.states.alreadyRegistered.title}</DialogTitle>
              <p className="text-sm text-muted-foreground">{modal.states.alreadyRegistered.message}</p>
            </div>
            <Button onClick={onClose} className="w-full bg-amber-500 hover:bg-amber-600 text-white">
              {modal.states.alreadyRegistered.ctaLabel}
            </Button>
          </div>
        )}

        {/* Form state */}
        {showForm && (
          <>
            <DialogHeader className="px-6 pt-6 pb-4">
              <DialogTitle>{modal.states.idle.title}</DialogTitle>
              {isPaid && (
                <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                  <Ticket className="w-3.5 h-3.5" strokeWidth={1.5} />
                  {formatPrice(event.ticketPriceCents!)} per ticket
                </p>
              )}
            </DialogHeader>

            <Separator />

            <form onSubmit={handleSubmit} className="px-6 py-4 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="reg-name">Full name</Label>
                <Input
                  id="reg-name"
                  type="text"
                  placeholder="Jordan Lehi"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="reg-email">Email address</Label>
                <Input
                  id="reg-email"
                  type="email"
                  placeholder="jordan@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <Button
                  type="submit"
                  disabled={!canSubmit}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white shadow-sm shadow-amber-500/20"
                >
                  {isLoading && (
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  )}
                  {submitLabel}
                </Button>
                <p className="text-[11px] text-muted-foreground text-center">
                  We'll send a confirmation to your email. No spam.
                </p>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
