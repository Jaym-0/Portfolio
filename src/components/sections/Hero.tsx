import { profile } from '../../data/profile'
import { navigateToPage } from '../../lib/navigation'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SocialLinks } from '../ui/SocialLinks'
import { ArrowRight, PinIcon } from '../ui/Icons'

export function Hero() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="hero section-container" id="home" aria-labelledby="hero-title">
      <div className="hero-copy" data-pond-dim>
        <h1 id="hero-title">Dhananjay Prajapati</h1>
        <p className="hero-role-line">{profile.role}<span aria-hidden="true">·</span>{profile.secondaryRole}</p>
        <p className="hero-intro">{profile.introduction}</p>
        <p className="hero-location"><PinIcon />{profile.location}</p>
        <div className="hero-actions">
          <a className="hero-quick-link" href="/projects" onClick={(event) => { event.preventDefault(); navigateToPage('projects', reducedMotion) }}>Projects <ArrowRight /></a>
          <a className="hero-quick-link" href="/contact" onClick={(event) => { event.preventDefault(); navigateToPage('contact', reducedMotion) }}>Contact <ArrowRight /></a>
        </div>
        <SocialLinks />
      </div>
    </section>
  )
}
