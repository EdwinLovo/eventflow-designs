import { useState } from 'react'
import data from '@/../product/sections/public-event-page/data.json'
import type { RegistrationState, ScheduleView } from '@/../product/sections/public-event-page/types'
import { PublicEventPage } from './components/PublicEventPage'

export default function PublicEventPagePreview() {
  const [scheduleView, setScheduleView] = useState<ScheduleView>('list')
  const [registrationState, setRegistrationState] = useState<RegistrationState>('idle')

  function handleSubmitRegistration({ name, email }: { name: string; email: string }) {
    console.log('Registration submitted:', { name, email })
    setRegistrationState('loading')
    // Simulate API call
    setTimeout(() => {
      setRegistrationState('success')
    }, 1200)
  }

  function handleCloseModal() {
    console.log('Modal closed')
    setRegistrationState('idle')
  }

  return (
    <PublicEventPage
      event={data.event}
      venues={data.venues}
      scheduleItems={data.scheduleItems}
      registrationModal={data.registrationModal}
      scheduleView={scheduleView}
      registrationState={registrationState}
      onRegister={() => console.log('Register clicked')}
      onSubmitRegistration={handleSubmitRegistration}
      onCloseRegistrationModal={handleCloseModal}
      onScheduleViewChange={setScheduleView}
    />
  )
}
