import { SectionHeading } from '../ui/SectionHeading'

const notes = [
  { title: 'Understand first', body: 'I like to get to the heart of a problem before deciding how to solve it.' },
  { title: 'Build with care', body: 'Useful software comes from thoughtful details, clear structure, and steady iteration.' },
  { title: 'Stay curious', body: 'I enjoy learning how systems fit together, from a user interface down to the data behind it.' },
]

export function About() {
  return (
    <section id="about" className="section-container section-block about-section" aria-labelledby="about-title">
      <SectionHeading id="about-title" eyebrow="A little about me" title="Curiosity is where I start." description="I'm a computer science student who enjoys the space between a good idea and the system that makes it real." />
      <div className="about-layout">
        <div className="about-story">
          <p className="about-lead">I study Computer Science and Engineering at <strong>BBDNIIT, Lucknow</strong>, and spend my time learning by making things.</p>
          <p>My interests move between frontend and backend development, C++ and problem solving, and the newer possibilities of AI-powered applications. I'm especially drawn to understanding the systems underneath the interface: how information moves, where it belongs, and how software stays useful as it grows.</p>
          <p>I try to build with clarity and intention, keep the details humane, and stay open to better questions.</p>
        </div>
        <div className="about-notes">
          {notes.map((note) => <article className="about-note" key={note.title}><div><h3>{note.title}</h3><p>{note.body}</p></div></article>)}
        </div>
      </div>
    </section>
  )
}
