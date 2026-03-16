import { useState } from 'react'
import data from '@/../product/sections/attendee-dashboard/data.json'
import type { ScheduleView, AgendaFilter } from '@/../product/sections/attendee-dashboard/types'
import { AttendeeDashboard } from './components/AttendeeDashboard'

export default function AttendeeDashboardPreview() {
  const [agendaItemIds, setAgendaItemIds] = useState<string[]>(data.agendaItemIds)
  const [scheduleView, setScheduleView] = useState<ScheduleView>('list')
  const [agendaFilter, setAgendaFilter] = useState<AgendaFilter>('all')

  function handleAdd(sessionId: string) {
    setAgendaItemIds((prev) => [...prev, sessionId])
  }

  function handleRemove(sessionId: string) {
    setAgendaItemIds((prev) => prev.filter((id) => id !== sessionId))
  }

  return (
    <AttendeeDashboard
      attendee={data.attendee}
      event={data.event}
      venues={data.venues}
      scheduleItems={data.scheduleItems}
      agendaItemIds={agendaItemIds}
      scheduleView={scheduleView}
      agendaFilter={agendaFilter}
      onAddToAgenda={handleAdd}
      onRemoveFromAgenda={handleRemove}
      onScheduleViewChange={setScheduleView}
      onAgendaFilterChange={setAgendaFilter}
    />
  )
}
