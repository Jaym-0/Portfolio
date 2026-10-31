import { profile } from '../../data/profile'
import { SectionHeading } from '../ui/SectionHeading'
import { ArrowUpRight } from '../ui/Icons'

export function DSA() {
  return <section id="dsa" className="section-container section-block dsa-section" aria-labelledby="dsa-title">
    <SectionHeading id="dsa-title" eyebrow="Thinking in steps" title="Problem solving is a practice." description="I use C++ and data structures and algorithms to get more deliberate about breaking problems down." />
    <div className="dsa-layout">
      <div className="dsa-statement"><span className="dsa-symbol">{`{ }`}</span><p>One problem at a time.<br /><em>One clearer idea each time.</em></p></div>
      <div className="dsa-detail"><p>Regular coding practice helps me build fluency in algorithms, reason about trade-offs, and write solutions I can explain.</p><div className="dsa-milestones">{profile.milestones.map((item) => <div key={item.label}><b>{item.value}</b><span>{item.label}</span></div>)}</div><div className="dsa-links">{profile.leetcode ? <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode profile <ArrowUpRight /></a> : <span>LeetCode profile <small>Add link in profile.ts</small></span>}{profile.github ? <a href={profile.github} target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight /></a> : <span>GitHub profile <small>Add link in profile.ts</small></span>}</div></div>
    </div>
  </section>
}
