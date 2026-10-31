import { SectionHeading } from '../ui/SectionHeading'
const notes = [
  {
    title: 'Problem solver',
    body: 'C++ and DSA keep me thinking, questioning, and looking for better ways to solve things.'
  },
  {
    title: 'Always exploring',
    body: 'From web development to Python and AI, I rarely stick to just one technology.'
  },
  {
    title: 'Learn by building',
    body: 'I believe the best way to understand something is to get my hands dirty and build it myself.'
  },
]

export function About() {
  return (
    <section id="about" className="section-container section-block about-section" aria-labelledby="about-title">
      <SectionHeading
        id="about-title"
        title="Curiosity keeps me moving."
        description="I like exploring ideas, figuring out how things work, and turning random thoughts into something real."
      />

      <div className="about-layout">
        <div className="about-story">
          <p className="about-lead">
            I'm Dhananjay, studying Computer Science and Engineering at <strong>BBDNIIT, Lucknow</strong>. Most of my time goes into coding, experimenting, learning, and occasionally wondering why something worked five minutes ago but doesn't anymore.
          </p>

          <p>
            I spend time with C++, DSA, web development, and Python, while exploring AI and new ways to build useful things. I enjoy jumping between ideas, trying different technologies, and understanding what's happening behind the scenes.
          </p>

          <p>
            I don't like limiting myself to what I already know. There's always something new to explore, something to build, or something that makes me curious enough to lose track of time.
          </p>
        </div>

        <div className="about-notes">
          {notes.map((note) => (
            <article className="about-note" key={note.title}>
              <div>
                <h3>{note.title}</h3>
                <p>{note.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

