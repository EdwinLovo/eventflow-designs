import { useState } from 'react'
import data from '@/../product/sections/event-management/data.json'
import type { Event, EventDetailTab } from '@/../product/sections/event-management/types'
import { EventList } from './components/EventList'
import { EventFormModal } from './components/EventFormModal'
import { EventDetail } from './components/EventDetail'

type ModalState = { mode: 'closed' } | { mode: 'create' } | { mode: 'edit'; event: Event }

export default function EventListPreview() {
  const [events, setEvents] = useState<Event[]>(data.events as Event[])
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<EventDetailTab>('overview')
  const [modal, setModal] = useState<ModalState>({ mode: 'closed' })

  const selectedEvent = events.find((e) => e.id === selectedEventId) ?? null

  const handleSave = (formData: Partial<Event>) => {
    if (modal.mode === 'create') {
      setEvents((prev) => [...prev, {
        id: `evt-${Date.now()}`,
        slug: formData.name?.toLowerCase().replace(/\s+/g, '-') ?? '',
        registrationCount: 0,
        sessionCount: 0,
        createdAt: new Date().toISOString(),
        ...formData,
      } as Event])
    } else if (modal.mode === 'edit') {
      setEvents((prev) => prev.map((e) => e.id === modal.event.id ? { ...e, ...formData } : e))
    }
  }

  if (selectedEvent) {
    return (
      <EventDetail
        selectedEvent={selectedEvent}
        activeTab={activeTab}
        venues={data.venues}
        scheduleItems={data.scheduleItems}
        registrations={data.registrations}
        analytics={data.analytics}
        onBackToList={() => { setSelectedEventId(null); setActiveTab('overview') }}
        onTabChange={setActiveTab}
        onEditEvent={(id) => {
          const event = events.find((e) => e.id === id)
          if (event) setModal({ mode: 'edit', event })
        }}
        onCreateScheduleItem={() => console.log('Add session')}
        onEditScheduleItem={(id) => console.log('Edit session:', id)}
        onDeleteScheduleItem={(id) => console.log('Delete session:', id)}
        onCreateVenue={() => console.log('Add venue')}
        onEditVenue={(id) => console.log('Edit venue:', id)}
        onDeleteVenue={(id) => console.log('Delete venue:', id)}
        onExportRegistrations={() => console.log('Export CSV')}
      />
    )
  }

  return (
    <>
      <EventList
        events={events}
        onSelectEvent={(id) => { setSelectedEventId(id); setActiveTab('overview') }}
        onCreateEvent={() => setModal({ mode: 'create' })}
        onEditEvent={(id) => {
          const event = events.find((e) => e.id === id)
          if (event) setModal({ mode: 'edit', event })
        }}
        onDeleteEvent={(id) => setEvents((prev) => prev.filter((e) => e.id !== id))}
      />
      <EventFormModal
        open={modal.mode !== 'closed'}
        event={modal.mode === 'edit' ? modal.event : null}
        onClose={() => setModal({ mode: 'closed' })}
        onSave={handleSave}
      />
    </>
  )
}
