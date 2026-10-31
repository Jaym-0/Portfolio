import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { profile } from '../../data/profile'
import { SectionHeading } from '../ui/SectionHeading'

const programmingLanguages = ['C++', 'JavaScript', 'Python', 'Java']

const delay = (i: number) => ({ '--d': `${i * 70}ms` } as CSSProperties)

// Turns text like "Fluent" or "Basic" into 1-5 dots (unknown text = 3)
function levelOf(proficiency?: string) {
  const p = (proficiency ?? '').toLowerCase()
  if (/native|mother/.test(p)) return 5
  if (/fluent|advanced|proficient/.test(p)) return 4
  if (/intermediate|conversational|working/.test(p)) return 3
  if (/basic|beginner|elementary/.test(p)) return 2
  return 3
}

export function Languages() {
  const ref = useRef<HTMLElement>(null)
  const lastLine = programmingLanguages.length + 2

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

  return (
    <section
      ref={ref}
      id="languages"
      className="section-container section-block languages-section"
      aria-labelledby="languages-title"
    >
      <SectionHeading
        id="languages-title"
        eyebrow="Words & syntax"
        title="Languages, in two senses."
        description="A distinction between the languages I communicate in and the ones I use to build."
      />

      <div className="language-columns">
        {/* Human languages */}
        <article className="language-column">
          <div className="language-column-head reveal" data-reveal>
            <span className="language-tag">SPOKEN</span>
            <h3>Human languages</h3>
            <p>The languages I communicate in, and how comfortable I am in each.</p>
          </div>

          <div className="language-items">
            {profile.humanLanguages.map((language, i) => {
              const level = levelOf(language.proficiency)
              return (
                <div className="reveal" data-reveal style={delay(i + 1)} key={language.name}>
                  <div className="language-item">
                    <div className="language-item-main">
                      <b>{language.name}</b>
                      <span>{language.proficiency}</span>
                    </div>
                    <div className="language-dots" aria-hidden="true">
                      {Array.from({ length: 5 }, (_, d) => (
                        <i key={d} className={d < level ? 'on' : ''} />
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </article>

        {/* Programming languages */}
        <article className="language-column">
          <div className="language-column-head reveal" data-reveal style={delay(1)}>
            <span className="language-tag">CODE</span>
            <h3>Programming languages</h3>
            <p>The syntax I use to turn ideas into working software.</p>
          </div>

          <div className="reveal reveal-grow" data-reveal style={delay(2)}>
            <div className="code-window">
              <div className="code-window-top">
                <span />
                <span />
                <span />
                <em>languages.ts</em>
              </div>

              <div className="code-body">
                <div className="code-line">
                  <span className="ln">1</span>
                  <code>
                    <span className="kw">const</span> buildsWith <span className="op">=</span> [
                  </code>
                </div>

                {programmingLanguages.map((language, i) => (
                  <div className="code-line code-line-item" key={language}>
                    <span className="ln">{i + 2}</span>
                    <code className="code-indent">
                      <span className="str">'{language}'</span>,
                    </code>
                  </div>
                ))}

                <div className="code-line">
                  <span className="ln">{lastLine}</span>
                  <code>]</code>
                </div>

                <div className="code-line code-line-comment">
                  <span className="ln">{lastLine + 1}</span>
                  <code>
                    <span className="cm">
                      // {programmingLanguages.length} languages, and counting
                    </span>
                    <span className="code-caret" aria-hidden="true" />
                  </code>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}