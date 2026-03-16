import { Download, Users } from 'lucide-react'
import type { Registration, PaymentStatus } from '@/../product/sections/event-management/types'

interface RegistrationsTabProps {
  registrations: Registration[]
  onExport?: () => void
}

const STATUS_STYLES: Record<PaymentStatus, string> = {
  completed: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
  pending:   'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  failed:    'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400',
  free:      'bg-muted text-muted-foreground',
}

const STATUS_LABELS: Record<PaymentStatus, string> = {
  completed: 'Paid',
  pending:   'Pending',
  failed:    'Failed',
  free:      'Free',
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function getInitials(name: string) {
  return name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
}

export function RegistrationsTab({ registrations, onExport }: RegistrationsTabProps) {
  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground">
          {registrations.length} registrant{registrations.length !== 1 ? 's' : ''}
        </p>
        <button
          onClick={onExport}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground border border-border rounded-md hover:bg-muted transition-colors"
        >
          <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
          Export CSV
        </button>
      </div>

      {registrations.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-12 flex flex-col items-center text-center">
          <Users className="w-8 h-8 text-muted-foreground mb-3" strokeWidth={1.5} />
          <p className="text-sm font-medium text-foreground mb-1">No registrations yet</p>
          <p className="text-xs text-muted-foreground">Registrations will appear here once attendees sign up.</p>
        </div>
      ) : (
        <div className="rounded-lg border border-border overflow-hidden bg-card">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide">Attendee</th>
                <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide hidden sm:table-cell">Email</th>
                <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide">Status</th>
                <th className="px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide hidden md:table-cell">Registered</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((reg) => (
                <tr key={reg.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center shrink-0">
                        <span className="text-[10px] font-semibold text-muted-foreground">
                          {getInitials(reg.attendeeName)}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-foreground">{reg.attendeeName}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <p className="text-sm text-muted-foreground">{reg.attendeeEmail}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded-md text-xs font-medium ${STATUS_STYLES[reg.paymentStatus]}`}>
                      {STATUS_LABELS[reg.paymentStatus]}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <p className="text-sm text-muted-foreground">{formatDate(reg.registeredAt)}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
