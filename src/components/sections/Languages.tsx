import { profile } from '../../data/profile'
import { SectionHeading } from '../ui/SectionHeading'

const programmingLanguages = ['C++', 'JavaScript', 'Python', 'Java']

export function Languages() {
  return <section id="languages" className="section-container section-block languages-section" aria-labelledby="languages-title">
    <SectionHeading id="languages-title" eyebrow="Words & syntax" title="Languages, in two senses." description="A distinction between the languages I communicate in and the ones I use to build." />
    <div className="language-columns">
      <article className="language-column"><div className="language-column-head"><h3>Human languages</h3><p>Editable placeholders for spoken languages and comfort level.</p></div><div className="language-items">{profile.humanLanguages.map((language) => <div className="language-item" key={language.name}><b>{language.name}</b><span>{language.proficiency}</span></div>)}</div></article>
      <article className="language-column"><div className="language-column-head"><h3>Programming languages</h3><p>The syntax I use to turn ideas into working software.</p></div><div className="language-items">{programmingLanguages.map((language) => <div className="language-item" key={language}><b>{language}</b></div>)}</div></article>
    </div>
  </section>
}
