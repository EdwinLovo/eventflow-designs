import { useState } from 'react'
import { Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import type { PublicEventPageProps } from '@/../product/sections/public-event-page/types'
import { EventHero } from './EventHero'
import { ScheduleSection } from './ScheduleSection'
import { VenueSection } from './VenueSection'
import { RegistrationModal } from './RegistrationModal'

export function PublicEventPage({
  event,
  venues,
  scheduleItems,
  registrationModal,
  scheduleView = 'list',
  registrationState = 'idle',
  onRegister,
  onSubmitRegistration,
  onCloseRegistrationModal,
  onScheduleViewChange,
}: PublicEventPageProps) {
  const [modalOpen, setModalOpen] = useState(false)

  function handleRegister() {
    setModalOpen(true)
    onRegister?.()
  }

  function handleClose() {
    setModalOpen(false)
    onCloseRegistrationModal?.()
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Minimal public page header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-amber-500 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-[11px] font-bold tracking-widest uppercase text-foreground">EventFlow</span>
          </div>
          <Button
            size="sm"
            onClick={handleRegister}
            className="bg-amber-500 hover:bg-amber-600 text-white shadow-sm shadow-amber-500/20"
          >
            Register
          </Button>
        </div>
      </header>

      {/* Hero */}
      <EventHero event={event} onRegister={handleRegister} />

      {/* Schedule */}
      <ScheduleSection
        items={scheduleItems}
        venues={venues}
        view={scheduleView}
        onViewChange={onScheduleViewChange}
      />

      {/* Venues + Map */}
      <VenueSection venues={venues} />

      {/* Footer */}
      <Separator />
      <footer className="max-w-4xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>Powered by <span className="font-medium text-foreground">EventFlow</span></span>
        <span>{event.name}</span>
      </footer>

      {/* Registration modal */}
      <RegistrationModal
        isOpen={modalOpen}
        event={event}
        modal={registrationModal}
        registrationState={registrationState}
        onSubmit={onSubmitRegistration}
        onClose={handleClose}
      />
    </div>
  )
}
