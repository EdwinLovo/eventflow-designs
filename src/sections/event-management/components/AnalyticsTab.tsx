import { Users, TrendingUp } from 'lucide-react'
import type { Analytics } from '@/../product/sections/event-management/types'

interface AnalyticsTabProps {
  analytics: Analytics
}

function MiniBarChart({ data }: { data: Array<{ date: string; count: number }> }) {
  const max = Math.max(...data.map((d) => d.count), 1)
  return (
    <div className="flex items-end gap-1 h-16">
      {data.map((d) => (
        <div key={d.date} className="group flex-1 flex flex-col items-center gap-1 relative">
          <div
            className="w-full rounded-t-sm bg-amber-400/60 dark:bg-amber-500/40 group-hover:bg-amber-500 dark:group-hover:bg-amber-400 transition-colors"
            style={{ height: `${(d.count / max) * 100}%` }}
            title={`${d.date}: ${d.count}`}
          />
        </div>
      ))}
    </div>
  )
}

export function AnalyticsTab({ analytics }: AnalyticsTabProps) {
  const maxAgenda = Math.max(...analytics.topSessions.map((s) => s.agendaCount), 1)

  return (
    <div className="space-y-6">
      {/* Total registrations stat */}
      <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-card w-fit">
        <div className="w-8 h-8 rounded-md bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center shrink-0">
          <Users className="w-4 h-4 text-amber-600 dark:text-amber-400" strokeWidth={1.5} />
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground tabular-nums">{analytics.totalRegistrations.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Total registrations</p>
        </div>
      </div>

      {/* Registrations over time */}
      <div className="rounded-lg border border-border bg-card p-4">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
          <p className="text-sm font-medium text-foreground">Registrations over time</p>
        </div>
        <MiniBarChart data={analytics.registrationsOverTime} />
        <div className="flex justify-between mt-1.5">
          <p className="text-[10px] text-muted-foreground">
            {new Date(analytics.registrationsOverTime[0].date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </p>
          <p className="text-[10px] text-muted-foreground">
            {new Date(analytics.registrationsOverTime.at(-1)!.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Per-session interest */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="px-4 py-3 border-b border-border">
          <p className="text-sm font-medium text-foreground">Session interest</p>
          <p className="text-xs text-muted-foreground mt-0.5">Attendees who added each session to their agenda</p>
        </div>
        <div className="divide-y divide-border">
          {analytics.topSessions.map((session) => (
            <div key={session.sessionId} className="px-4 py-3">
              <div className="flex items-center justify-between gap-3 mb-1.5">
                <p className="text-sm text-foreground truncate">{session.title}</p>
                <p className="text-sm font-semibold text-foreground tabular-nums shrink-0">{session.agendaCount}</p>
              </div>
              <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-amber-400 dark:bg-amber-500"
                  style={{ width: `${(session.agendaCount / maxAgenda) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
