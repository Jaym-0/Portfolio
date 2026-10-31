import { profile } from '../../data/profile'

const links = [
  { label: 'GitHub', url: profile.github },
  { label: 'LinkedIn', url: profile.linkedin },
  { label: 'Email', url: profile.email ? `mailto:${profile.email}` : '' },
  { label: 'Résumé', url: profile.resume },
]

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <nav className={`social-links ${compact ? 'social-links-compact' : ''}`} aria-label="Contact and profile links">
      {links.map(({ label, url }, index) => <span className="social-link-item" key={label}>
        {index > 0 && <span className="social-separator" aria-hidden="true">/</span>}
        {url ? <a href={url} target={label === 'Email' ? undefined : '_blank'} rel={label === 'Email' ? undefined : 'noreferrer'}>{label}</a> : (
          <span className="placeholder-link" title={`Add your ${label} link in src/data/profile.ts`}>{label}</span>
        )}
      </span>)}
    </nav>
  )
}
