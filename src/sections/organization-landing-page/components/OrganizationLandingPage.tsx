import { Zap, CalendarX } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import type { OrganizationLandingPageProps, OrganizationEvent } from '@/../product/sections/organization-landing-page/types'
import { OrgHero } from './OrgHero'
import { EventCard } from './EventCard'

function partitionEvents(events: OrganizationEvent[]) {
  const upcoming = events.filter((e) => e.isUpcoming)
  const past = events.filter((e) => !e.isUpcoming)
  return { upcoming, past }
}

export function OrganizationLandingPage({
  organization,
  events,
  onEventClick,
}: OrganizationLandingPageProps) {
  const { upcoming, past } = partitionEvents(events)
  const hasEvents = events.length > 0

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Minimal branded header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-amber-500 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-[11px] font-bold tracking-widest uppercase text-foreground">
              EventFlow
            </span>
          </div>
          <span className="text-xs text-muted-foreground hidden sm:block">
            {organization.name}
          </span>
        </div>
      </header>

      {/* Hero */}
      <OrgHero organization={organization} />

      {/* Events */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        {!hasEvents ? (
          /* Empty state */
          <div className="py-24 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
              <CalendarX className="w-6 h-6 text-zinc-400 dark:text-zinc-500" strokeWidth={1.5} />
            </div>
            <h2 className="text-lg font-semibold text-foreground">No events yet</h2>
            <p className="mt-1.5 text-sm text-muted-foreground max-w-xs">
              {organization.name} hasn't published any events. Check back soon.
            </p>
          </div>
        ) : (
          <>
            {/* Upcoming events */}
            {upcoming.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <h2 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                    Upcoming Events
                  </h2>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {upcoming.length}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {upcoming.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      onEventClick={() => onEventClick?.(event.id)}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Past events */}
            {past.length > 0 && (
              <section className={upcoming.length > 0 ? 'mt-14' : ''}>
                {upcoming.length > 0 && <Separator className="mb-10" />}
                <div className="flex items-center gap-3 mb-6">
                  <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                    Past Events
                  </h2>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {past.length}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {past.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      onEventClick={() => onEventClick?.(event.id)}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <Separator />
      <footer className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          Powered by{' '}
          <span className="font-medium text-foreground">EventFlow</span>
        </span>
        <span>{organization.name}</span>
      </footer>
    </div>
  )
}
