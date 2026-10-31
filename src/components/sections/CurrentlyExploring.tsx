import { exploring } from '../../data/skills'
import { SectionHeading } from '../ui/SectionHeading'

export function CurrentlyExploring() {
  return <section id="exploring" className="section-container section-block exploring-section" aria-labelledby="exploring-title">
    <SectionHeading id="exploring-title" eyebrow="Current focus" title="What I’m learning." />
    <div className="exploring-list">{exploring.map((topic) => <div key={topic}><b>{topic}</b><i aria-hidden="true">↗</i></div>)}</div>
  </section>
}
