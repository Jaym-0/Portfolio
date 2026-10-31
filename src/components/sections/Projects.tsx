import { projects } from '../../data/projects'
import { SectionHeading } from '../ui/SectionHeading'
import { ArrowUpRight } from '../ui/Icons'
import type { Project } from '../../types'

function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === 'memory') {
    return <div className="project-visual visual-memory" role="img" aria-label="CodeMemory AI concept preview">
      <div className="visual-window"><div className="visual-window-top"><span /><span /><span /><i>repository / context</i></div><div className="memory-layout"><div className="memory-sidebar"><b>CODEMEMORY</b><span>Overview</span><span>Commits</span><span>Dependencies</span><span>Timeline</span></div><div className="memory-main"><div className="memory-label">REPOSITORY MAP <i>context view</i></div><div className="memory-graph"><span className="node node-a">app.tsx</span><span className="node node-b">api.ts</span><span className="node node-c">store.ts</span><span className="node node-d">vector.ts</span><i className="graph-line line-ab" /><i className="graph-line line-ac" /><i className="graph-line line-bd" /></div><div className="memory-query"><span>Ask about this codebase...</span><b>↗</b></div></div></div></div>
    </div>
  }
  if (project.visual === 'snap') {
    return <div className="project-visual visual-snap" role="img" aria-label="SnapWritoo creative publishing preview">
      <div className="snap-heading"><span>SNAP / WRITOO</span><span>Stories for the in-between</span></div><div className="snap-grid"><div className="snap-tile snap-tile-image"><span>frames<br />of quiet</span></div><div className="snap-tile snap-tile-poem"><b>“</b><span>somewhere<br />between here<br />and becoming</span><i>— notes</i></div><div className="snap-tile snap-tile-cricket"><span>FIELD NOTES</span><b>the long<br />afternoon</b><i>cricket / field notes</i></div></div>
    </div>
  }
  return <div className="project-visual visual-kirana" role="img" aria-label="Kirana stock management concept preview">
    <div className="kirana-app"><div className="kirana-top"><b>dukān<span>.</span></b><span>Offline mode</span></div><div className="kirana-greeting"><small>STORE OVERVIEW</small><h3>Good morning,<br />Sharma ji</h3></div><div className="kirana-summary"><div><small>Items in stock</small><b>—</b></div><div><small>Need attention</small><b>— <i>↗</i></b></div></div><div className="kirana-stock"><div><span className="stock-icon">A</span><span>Atta · 10 kg</span><b>Set quantity</b></div><div><span className="stock-icon stock-yellow">O</span><span>Cooking oil · 1 L</span><b className="stock-low">Low stock</b></div><div><span className="stock-icon stock-green">R</span><span>Rice · 5 kg</span><b>Set quantity</b></div></div></div>
  </div>
}

function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card">
    <ProjectVisual project={project} />
    <div className="project-card-body">
      <div className="project-title-row"><div><h3>{project.name}</h3></div><span className="project-arrow" aria-hidden="true">↗</span></div>
      <p className="project-tagline">{project.tagline}</p>
      <p className="project-description">{project.description}</p>
      <div className="project-problem"><span>THE PROBLEM</span><p>{project.problem}</p></div>
      <div className="project-features"><span className="project-label">KEY FEATURES</span><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
      <div className="project-tech" aria-label="Technologies">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
      <div className="project-links">
        {project.repository ? <a href={project.repository} target="_blank" rel="noreferrer">Repository <ArrowUpRight /></a> : <span title="Add this project's URL in src/data/projects.ts">Repository <small>Link to add</small></span>}
        {project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Live preview <ArrowUpRight /></a> : <span title="Add this project's URL in src/data/projects.ts">Live preview <small>Link to add</small></span>}
      </div>
    </div>
  </article>
}

export function Projects() {
  return <section id="projects" className="section-container section-block projects-section" aria-labelledby="projects-title">
    <SectionHeading id="projects-title" eyebrow="Projects" title="Software with a purpose." description="Repository memory, creative publishing, and simpler inventory for local stores." />
    <div className="projects-grid">{projects.map((project) => <ProjectCard key={project.name} project={project} />)}</div>
  </section>
}
