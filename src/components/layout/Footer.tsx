import { profile } from '../../data/profile'
import { ArrowUpRight } from '../ui/Icons'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { navigateToPage } from '../../lib/navigation'

export function Footer() {
  const reducedMotion = useReducedMotion()
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="footer-brand" href="/" onClick={(event) => { event.preventDefault(); navigateToPage('home', reducedMotion) }}>{profile.name}<span>© {new Date().getFullYear()}</span></a>
        <a className="back-to-top" href="/" onClick={(event) => { event.preventDefault(); navigateToPage('home', reducedMotion) }}>Back to home <ArrowUpRight /></a>
      </div>
    </footer>
  )
}
