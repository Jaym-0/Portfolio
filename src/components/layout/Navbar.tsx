import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { pageLabels, pageRoutes } from '../../data/navigation'
import { navigateToPage } from '../../lib/navigation'
import type { PortfolioPageId } from '../../types'
import NeonParticleButton from '../ui/NeonParticleButton'
const navItems = (Object.keys(pageRoutes) as PortfolioPageId[]).map((id) => ({ id, label: pageLabels[id], href: pageRoutes[id] }))
const DUNE_PALETTE = ['#3a5eed', '#3f3892', '#ac83ea', '#b86f21']
type NavbarProps = {
  activePage: PortfolioPageId
  onOpenDune: () => void
}

export function Navbar({ activePage, onOpenDune }: NavbarProps) {
  const reducedMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const visitHome = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    navigateToPage('home', reducedMotion)
    setMenuOpen(false)
  }

  const visit = (event: MouseEvent<HTMLAnchorElement>, id: PortfolioPageId) => {
    event.preventDefault()
    setMenuOpen(false)
    navigateToPage(id, reducedMotion)
  }

  useEffect(() => {
    if (!menuOpen) return
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      window.requestAnimationFrame(() => menuButtonRef.current?.focus())
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 901px)')
    const closeOnDesktop = () => {
      if (media.matches) setMenuOpen(false)
    }
    media.addEventListener('change', closeOnDesktop)
    return () => media.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="wordmark" href={pageRoutes.home} onClick={visitHome} aria-label="Dhananjay Prajapati home">
          <span>Dhananjay Prajapati</span>
        </a>
        <div className="nav-actions">
          <NeonParticleButton
            id="dune-open-button"
            text=">_DUNE"
            width={100}
            height={42}
            fontSize={14}
            particleDensity={1.7}
            glowIntensity={0.9}
            palette={DUNE_PALETTE}
            onClick={onOpenDune}
            aria-haspopup={activePage === 'home' ? undefined : 'dialog'}
          />
          <button
            ref={menuButtonRef}
            className="nav-menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-page-menu"
            aria-label={menuOpen ? 'Close section menu' : 'Open section menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
      <nav id="mobile-page-menu" className="mobile-page-menu" aria-label="Portfolio sections" hidden={!menuOpen}>
        {navItems.map(({ id, label, href }) => (
          <a key={id} href={href} aria-current={activePage === id ? 'page' : undefined} onClick={(event) => visit(event, id)}>{label}</a>
        ))}
      </nav>
    </header>
  )
}
