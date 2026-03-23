import { Quote } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import type { Testimonial } from '@/../product/sections/eventflow-landing-page/types'

interface TestimonialCardProps {
  testimonial: Testimonial
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const initials = testimonial.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)

  return (
    <div className="relative flex flex-col justify-between p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
      {/* Quote icon */}
      <Quote className="w-6 h-6 text-amber-300 dark:text-amber-500/40 mb-4 -scale-x-100" strokeWidth={1.5} />

      {/* Quote text */}
      <blockquote className="text-sm text-foreground leading-relaxed flex-1">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3 mt-5 pt-5 border-t border-zinc-100 dark:border-zinc-800">
        <Avatar className="w-9 h-9">
          {testimonial.avatarUrl && (
            <AvatarImage src={testimonial.avatarUrl} alt={testimonial.name} />
          )}
          <AvatarFallback className="bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium text-foreground leading-tight">{testimonial.name}</p>
          <p className="text-xs text-muted-foreground leading-tight mt-0.5">{testimonial.title}</p>
        </div>
      </div>
    </div>
  )
}
