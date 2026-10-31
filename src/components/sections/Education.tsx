import { profile } from '../../data/profile'
import { SectionHeading } from '../ui/SectionHeading'

export function Education() {
  return <section id="education" className="section-container section-block education-section" aria-labelledby="education-title">
    <SectionHeading id="education-title" eyebrow="Education" title="A foundation in computer science." />
    <article className="education-card">
      <div className="education-date"><b>{profile.educationDates}</b></div>
      <div className="education-main"><h3>{profile.degree}</h3><p>{profile.school}</p><span className="education-university">{profile.university}</span></div>
      <div className="education-year"><b>{profile.year}</b></div>
    </article>
  </section>
}
