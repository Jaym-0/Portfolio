import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { Languages } from './components/sections/Languages'
import { Education } from './components/sections/Education'
import { DSA } from './components/sections/DSA'
import { CurrentlyExploring } from './components/sections/CurrentlyExploring'
import { Contact } from './components/sections/Contact'
import { DuneTerminal } from './components/dune/DuneTerminal'
import { KoiPond } from './components/pond/KoiPond'
import { pageFromPath, pageLabels, pageRoutes } from './data/navigation'
import { profile } from './data/profile'
import type { PortfolioPageId } from './types'

gsap.registerPlugin(ScrollTrigger)

const pageComponents = {
  home: Hero,
  about: About,
  projects: Projects,
  skills: Skills,
  languages: Languages,
  education: Education,
  dsa: DSA,
  exploring: CurrentlyExploring,
  contact: Contact,
} satisfies Record<PortfolioPageId, () => JSX.Element>

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname)
  const [duneOpen, setDuneOpen] = useState(false)
  const [compactViewport, setCompactViewport] = useState(() => window.matchMedia('(max-width: 900px)').matches)
  const [duneExpanded, setDuneExpanded] = useState(() => !window.matchMedia('(max-width: 900px)').matches)
  const pageId = pageFromPath(pathname)
  const isHome = pageId === 'home'
  const CurrentPage = pageComponents[pageId]

  useEffect(() => {
    const updatePath = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', updatePath)
    return () => window.removeEventListener('popstate', updatePath)
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(max-width: 900px)')
    const syncViewport = () => {
      setCompactViewport(media.matches)
      setDuneExpanded(!media.matches)
    }
    media.addEventListener('change', syncViewport)
    return () => media.removeEventListener('change', syncViewport)
  }, [])

  useEffect(() => {
    const knownPath = Object.values(pageRoutes).includes(pathname.replace(/\/+$/, '') || '/')
    if (!knownPath) {
      window.history.replaceState({ page: 'home' }, '', '/')
      setPathname('/')
    }
  }, [pathname])

  useEffect(() => {
    document.title = isHome ? `${profile.name}` : `${pageLabels[pageId]} — ${profile.name}`
  }, [isHome, pageId])

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        if (isHome) {
          gsap.from('.hero-copy > *', { y: 20, opacity: 0, duration: 0.75, stagger: 0.08, ease: 'power2.out', delay: 0.08 })
        }
        gsap.utils.toArray<HTMLElement>('.section-block').forEach((element) => {
          gsap.fromTo(element, { y: 22, opacity: 0 }, {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          })
        })
      })
      return () => context.revert()
    })
    return () => media.revert()
  }, [isHome, pageId])

  return <div className={`app-layout ${isHome ? 'app-layout-home' : 'app-layout-page'}`}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navbar activePage={pageId} onOpenDune={() => {
      if (isHome && compactViewport) setDuneExpanded(true)
      else if (isHome) window.requestAnimationFrame(() => document.getElementById('dune-command-input')?.focus())
      else setDuneOpen(true)
    }} />
    <main id="main-content" className={`route-stage ${isHome ? 'route-stage-home' : 'route-stage-page'}`}>
      {isHome && <KoiPond />}
      <CurrentPage />
      {isHome && <DuneTerminal open mode="embedded" minimized={compactViewport && !duneExpanded} onToggleMinimized={() => setDuneExpanded((expanded) => !expanded)} onClose={() => setDuneOpen(false)} />}
    </main>
    <Footer />
    {!isHome && <DuneTerminal open={duneOpen} mode="dialog" onClose={() => setDuneOpen(false)} />}
  </div>
}
