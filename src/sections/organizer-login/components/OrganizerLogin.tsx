import { Calendar, MapPin, BarChart2, Zap, AlertCircle, Loader2 } from 'lucide-react'
import type { OrganizerLoginProps, FeatureIcon } from '@/../product/sections/organizer-login/types'

const iconMap: Record<FeatureIcon, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  'calendar': Calendar,
  'map-pin': MapPin,
  'bar-chart': BarChart2,
}

function GoogleMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  )
}

export function OrganizerLogin({ data, isLoading, error, onGoogleSignIn }: OrganizerLoginProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">

      {/* Subtle dot-grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          color: 'oklch(0.553 0.013 58.071)',
        }}
      />

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-96 h-96 rounded-full bg-amber-400/5 dark:bg-amber-400/8 blur-3xl" />
      </div>

      {/* Login card */}
      <div className="relative w-full max-w-sm animate-fade-in">
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">

          {/* Amber accent bar */}
          <div className="h-[3px] w-full bg-gradient-to-r from-amber-400/60 via-amber-500 to-amber-400/60" />

          <div className="p-6 space-y-6">

            {/* Logo lockup */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center shrink-0">
                <Zap className="w-[18px] h-[18px] text-white" strokeWidth={2.5} />
              </div>
              <span className="text-base font-semibold text-foreground tracking-tight">EventFlow</span>
            </div>

            {/* Tagline */}
            <div>
              <h1 className="text-xl font-semibold text-foreground tracking-tight leading-snug mb-1">
                {data.tagline}
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {data.description}
              </p>
            </div>

            {/* Feature highlights */}
            <div className="space-y-3">
              {data.features.map((feature) => {
                const Icon = iconMap[feature.icon]
                return (
                  <div key={feature.title} className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-md bg-amber-50 dark:bg-amber-500/10 border border-amber-100 dark:border-amber-500/20 flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" strokeWidth={1.5} />
                    </div>
                    <p className="text-sm text-muted-foreground">{feature.title}</p>
                  </div>
                )
              })}
            </div>

            <div className="space-y-3">
              {/* Google sign-in button */}
              <button
                onClick={onGoogleSignIn}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-lg border border-border bg-background hover:bg-muted active:scale-[0.99] transition-all text-sm font-medium text-foreground disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                ) : (
                  <GoogleMark className="w-4 h-4" />
                )}
                {isLoading ? data.states.loading.buttonLabel : data.states.idle.buttonLabel}
              </button>

              {/* Error state */}
              {error && (
                <div className="flex gap-2 items-start px-3 py-2.5 rounded-lg bg-destructive/8 border border-destructive/20">
                  <AlertCircle className="w-3.5 h-3.5 text-destructive shrink-0 mt-[1px]" strokeWidth={1.5} />
                  <p className="text-xs text-destructive leading-relaxed">{error}</p>
                </div>
              )}

              {/* Organizer-only notice — single line */}
              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                {data.organizerNotice}
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
