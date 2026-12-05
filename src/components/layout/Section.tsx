import type { ReactNode } from 'react'
import type { SectionId } from '../../data/navigation'
import { Container } from './Container'

type SectionProps = {
  id: SectionId
  title: string
  children: ReactNode
} & (
  | { variant?: 'compact' }
  | { variant: 'feature'; kicker: string; subtitle: string }
)

export function Section(props: SectionProps) {
  const { id, title, children } = props
  const titleId = `${id}-title`

  return (
    <section id={id} aria-labelledby={titleId} className="content-section" tabIndex={-1}>
      {props.variant === 'feature' ? (
        <Container className="feature-container">
          <header className="feature-heading">
            <p className="feature-kicker">{props.kicker}</p>
            <h2 id={titleId}>{title}</h2>
            <p className="feature-subtitle">{props.subtitle}</p>
          </header>
          {children}
        </Container>
      ) : (
        <Container className="content-grid">
          <h2 id={titleId} className="section-title">{title}</h2>
          <div>{children}</div>
        </Container>
      )}
    </section>
  )
}
