import { useState } from 'react'
import { Zap, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { NavLink } from '@/../product/sections/eventflow-landing-page/types'

interface LandingNavProps {
  navLinks: NavLink[]
  onLogin?: () => void
  onGetStarted?: () => void
}

export function LandingNav({ navLinks, onLogin, onGetStarted }: LandingNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-200/60 dark:border-zinc-800/60 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center shadow-sm shadow-amber-500/25 group-hover:shadow-amber-500/40 transition-shadow">
            <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-sm font-bold tracking-tight text-foreground">EventFlow</span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.anchor}
              href={link.anchor}
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onLogin}
            className="text-muted-foreground hover:text-foreground"
          >
            Log in
          </Button>
          <Button
            size="sm"
            onClick={onGetStarted}
            className="bg-amber-500 hover:bg-amber-600 text-white shadow-sm shadow-amber-500/20 hover:shadow-amber-500/30 transition-all"
          >
            Get Started
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 -mr-2 text-muted-foreground hover:text-foreground"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 pb-4 pt-2">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.anchor}
                href={link.anchor}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-zinc-200 dark:border-zinc-800">
            <Button
              variant="outline"
              size="sm"
              onClick={() => { onLogin?.(); setMobileOpen(false) }}
              className="w-full justify-center"
            >
              Log in
            </Button>
            <Button
              size="sm"
              onClick={() => { onGetStarted?.(); setMobileOpen(false) }}
              className="w-full justify-center bg-amber-500 hover:bg-amber-600 text-white"
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
