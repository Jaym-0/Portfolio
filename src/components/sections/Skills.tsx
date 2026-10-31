import { skillGroups } from '../../data/skills'
import { SectionHeading } from '../ui/SectionHeading'

export function Skills() {
  return <section id="skills" className="section-container section-block skills-section" aria-labelledby="skills-title">
    <SectionHeading id="skills-title" eyebrow="Technical skills" title="Tools and technologies." description="Languages, frameworks, and tools I use across frontend, backend, and AI projects." />
    <div className="skills-grid">
      {skillGroups.map((group) => <article className="skill-group" key={group.title}>
        <div className="skill-group-head"><h3>{group.title}</h3></div>
        <div className="skill-list">{group.skills.map((skill) => <span key={skill}>{skill}<i aria-hidden="true">↗</i></span>)}</div>
      </article>)}
    </div>
  </section>
}
