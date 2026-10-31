import { projects } from "../../data/projects";
import { SectionHeading } from "../ui/SectionHeading";
import { ArrowUpRight } from "../ui/Icons";
import type { Project } from "../../types";

function getImage(project: Project) {
  // Use your own image if set, otherwise a random placeholder (stable per project)
  return (
    project.image ??
    `https://picsum.photos/seed/${encodeURIComponent(project.name)}/1000/680`
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card">
      <div className="project-visual">
        <img
          src={getImage(project)}
          alt={`${project.name} preview`}
          loading="lazy"
        />
        <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
      </div>

      <div className="project-card-body">
        <div className="project-title-row">
          <h3>{project.name}</h3>
          <span className="project-arrow" aria-hidden="true">↗</span>
        </div>

        <p className="project-tagline">{project.tagline}</p>
        <p className="project-description">{project.description}</p>

        <div className="project-problem">
          <span className="project-label">THE PROBLEM</span>
          <p>{project.problem}</p>
        </div>

        <div className="project-features">
          <span className="project-label">KEY FEATURES</span>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="project-tech" aria-label="Technologies">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-links">
          {project.repository ? (
            <a href={project.repository} target="_blank" rel="noreferrer">
              Repository <ArrowUpRight />
            </a>
          ) : (
            <span title="Add this project's URL in src/data/projects.ts">
              Repository <small>Link to add</small>
            </span>
          )}
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noreferrer">
              Live preview <ArrowUpRight />
            </a>
          ) : (
            <span title="Add this project's URL in src/data/projects.ts">
              Live preview <small>Link to add</small>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="section-container section-block projects-section"
      aria-labelledby="projects-title"
    >
      <SectionHeading
        id="projects-title"
        eyebrow="Projects"
        title="Software with a purpose."
        description="Repository memory, creative publishing, and simpler inventory for local stores."
      />
      <div className="projects-grid">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}