import { Calendar, MapPin, Ticket, BarChart3, Bookmark, Layers } from 'lucide-react'
import type { Feature } from '@/../product/sections/eventflow-landing-page/types'

interface FeatureCardProps {
  feature: Feature
}

const iconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  calendar: Calendar,
  'map-pin': MapPin,
  ticket: Ticket,
  'bar-chart': BarChart3,
  bookmark: Bookmark,
  layers: Layers,
}

export function FeatureCard({ feature }: FeatureCardProps) {
  const Icon = iconMap[feature.icon] || Layers

  return (
    <div className="group relative p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-amber-300 dark:hover:border-amber-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/[0.04]">
      {/* Icon */}
      <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center mb-4 group-hover:bg-amber-100 dark:group-hover:bg-amber-500/15 transition-colors">
        <Icon className="w-5 h-5 text-amber-600 dark:text-amber-400" strokeWidth={1.5} />
      </div>

      {/* Problem label */}
      <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1.5">
        {feature.problem}
      </p>

      {/* Solution title */}
      <h3 className="text-base font-semibold text-foreground mb-2 leading-snug">
        {feature.solution}
      </h3>

      {/* Description */}
      <p className="text-sm text-muted-foreground leading-relaxed">
        {feature.description}
      </p>
    </div>
  )
}
