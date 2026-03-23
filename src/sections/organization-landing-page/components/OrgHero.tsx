import { Globe, ExternalLink } from 'lucide-react'
import type { PublicOrganization } from '@/../product/sections/organization-landing-page/types'

interface OrgHeroProps {
  organization: PublicOrganization
}

const socialIcons: Record<string, string> = {
  twitter: '𝕏',
  linkedin: 'in',
  instagram: 'ig',
  website: '↗',
}

export function OrgHero({ organization }: OrgHeroProps) {
  return (
    <div className="relative">
      {/* Cover image or gradient fallback */}
      {organization.coverImageUrl ? (
        <div className="relative h-48 sm:h-56 md:h-72 overflow-hidden">
          <img
            src={organization.coverImageUrl}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/30 to-transparent" />
        </div>
      ) : (
        <div className="h-48 sm:h-56 md:h-72 bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-950 dark:from-zinc-900 dark:via-zinc-950 dark:to-black relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-zinc-950/60 to-transparent" />
        </div>
      )}

      {/* Organization info — overlapping the cover */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 -mt-16 sm:-mt-20 pb-8">
        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
          {/* Logo */}
          {organization.logoUrl ? (
            <img
              src={organization.logoUrl}
              alt={`${organization.name} logo`}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-4 border-background dark:border-zinc-900 object-cover shadow-lg bg-background"
            />
          ) : (
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-4 border-background dark:border-zinc-900 bg-amber-500 shadow-lg flex items-center justify-center">
              <span className="text-2xl sm:text-3xl font-bold text-white">
                {organization.name.charAt(0)}
              </span>
            </div>
          )}

          {/* Name, description, social */}
          <div className="flex-1 min-w-0 pt-2 sm:pt-6">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight leading-tight">
              {organization.name}
            </h1>
            {organization.description && (
              <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
                {organization.description}
              </p>
            )}

            {/* Social links */}
            {organization.socialLinks.length > 0 && (
              <div className="flex items-center gap-2 mt-4">
                {organization.socialLinks.map((link) => (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-amber-50 hover:text-amber-600 dark:hover:bg-amber-500/10 dark:hover:text-amber-400 transition-colors text-xs font-semibold"
                    title={link.platform}
                  >
                    {link.platform === 'website' ? (
                      <Globe className="w-3.5 h-3.5" strokeWidth={2} />
                    ) : (
                      socialIcons[link.platform] || <ExternalLink className="w-3.5 h-3.5" strokeWidth={2} />
                    )}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
