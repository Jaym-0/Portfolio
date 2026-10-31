import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { skillGroups } from '../../data/skills'
import { SectionHeading } from '../ui/SectionHeading'

const delay = (i: number) => ({ '--d': `${i * 70}ms` } as CSSProperties)

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  // 4 copies + translate -50% = seamless loop even with few skills
  const loop = [...items, ...items, ...items, ...items]
  return (
    <div className={`skills-marquee${reverse ? ' is-reverse' : ''}`} aria-hidden="true">
      <div className="skills-marquee-track">
        {loop.map((skill, i) => (
          <span key={`${skill}-${i}`} className="skills-marquee-item">
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Skills() {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState<string>('all')

  // scroll reveal
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const targets = root.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      targets.forEach((t) => t.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])

  const allSkills = Array.from(new Set(skillGroups.flatMap((g) => g.skills)))
  const mid = Math.ceil(allSkills.length / 2)
  const rowOne = allSkills.slice(0, mid)
  const rowTwo = allSkills.slice(mid).length ? allSkills.slice(mid) : allSkills

  return (
    <section
      ref={ref}
      id="skills"
      className="section-container section-block skills-section"
      aria-labelledby="skills-title"
    >
      <SectionHeading
        id="skills-title"
        eyebrow="Technical skills"
        title="Tools and technologies."
        description="Languages, frameworks, and tools I use across frontend, backend, and AI projects."
      />

      <div className="skills-marquees">
        <Marquee items={rowOne} />
        <Marquee items={rowTwo} reverse />
      </div>

      <div className="skills-toolbar reveal" data-reveal>
        <div className="skills-stats">
          <div>
            <b>{skillGroups.length}</b>
            <span>areas</span>
          </div>
          <div>
            <b>{allSkills.length}</b>
            <span>tools &amp; technologies</span>
          </div>
        </div>

        <div className="skills-filters" role="group" aria-label="Filter skills by area">
          <button
            type="button"
            className={`skills-filter${active === 'all' ? ' is-active' : ''}`}
            aria-pressed={active === 'all'}
            onClick={() => setActive('all')}
          >
            All
          </button>
          {skillGroups.map((group) => (
            <button
              type="button"
              key={group.title}
              className={`skills-filter${active === group.title ? ' is-active' : ''}`}
              aria-pressed={active === group.title}
              onClick={() => setActive(group.title)}
            >
              {group.title}
            </button>
          ))}
        </div>
      </div>

      <div className="skill-cards">
        {skillGroups.map((group, i) => {
          const dimmed = active !== 'all' && active !== group.title
          return (
            <div className="reveal" data-reveal style={delay(i)} key={group.title}>
              <article className={`skill-card${dimmed ? ' is-dimmed' : ''}`}>
                <span className="skill-card-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="skill-card-head">
                  <h3>{group.title}</h3>
                  <small>{group.skills.length} skills</small>
                </div>

                <div className="skill-chips">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            </div>
          )
        })}
      </div>
    </section>
  )
}