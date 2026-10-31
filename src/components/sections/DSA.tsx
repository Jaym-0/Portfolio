import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { profile } from '../../data/profile'
import { SectionHeading } from '../ui/SectionHeading'
import { ArrowUpRight } from '../ui/Icons'

const complexities = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)']
const bars = [38, 72, 26, 88, 54, 18, 66, 82, 34, 60, 46, 76, 30, 68]

const delay = (i: number) => ({ '--d': `${i * 70}ms` } as CSSProperties)

export function DSA() {
  const ref = useRef<HTMLElement>(null)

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
      id="dsa"
      className="section-container section-block dsa-section"
      aria-labelledby="dsa-title"
    >
      <SectionHeading
        id="dsa-title"
        eyebrow="Thinking in steps"
        title="Problem solving is a practice."
        description="I use C++ and data structures and algorithms to get more deliberate about breaking problems down."
      />

      <div className="dsa-layout">
        <div className="dsa-statement reveal" data-reveal>
          <span className="dsa-symbol">{`{ }`}</span>
          <p>
            One problem at a time.
            <br />
            <em>One clearer idea each time.</em>
            <span className="dsa-cursor" aria-hidden="true" />
          </p>

          <div className="dsa-bars" aria-hidden="true">
            {bars.map((h, i) => (
              <i key={i} style={{ '--h': `${h}%`, '--i': i } as CSSProperties} />
            ))}
          </div>

          <div className="dsa-big-o" aria-hidden="true">
            {complexities.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>

        <div className="dsa-detail">
          <p className="reveal" data-reveal style={delay(1)}>
            Regular coding practice helps me build fluency in algorithms, reason about
            trade-offs, and write solutions I can explain.
          </p>

          <div className="dsa-milestones">
            {profile.milestones.map((item, i) => (
              <div className="reveal" data-reveal style={delay(i + 2)} key={item.label}>
                <div className="dsa-milestone">
                  <b>{item.value}</b>
                  <span>{item.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="dsa-links reveal" data-reveal style={delay(5)}>
            {profile.leetcode ? (
              <a className="dsa-btn" href={profile.leetcode} target="_blank" rel="noreferrer">
                LeetCode profile <ArrowUpRight />
              </a>
            ) : (
              <span className="dsa-btn dsa-btn-off">
                LeetCode profile <small>Add link in profile.ts</small>
              </span>
            )}
            {profile.github ? (
              <a className="dsa-btn" href={profile.github} target="_blank" rel="noreferrer">
                GitHub profile <ArrowUpRight />
              </a>
            ) : (
              <span className="dsa-btn dsa-btn-off">
                GitHub profile <small>Add link in profile.ts</small>
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}