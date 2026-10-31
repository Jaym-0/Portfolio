interface SectionHeadingProps {
  id?: string
  eyebrow: string
  title: string
  description?: string
  light?: boolean
}

export function SectionHeading({ id, eyebrow, title, description, light = false }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${light ? 'section-heading-light' : ''}`}>
      <div className="section-heading-top">
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}
