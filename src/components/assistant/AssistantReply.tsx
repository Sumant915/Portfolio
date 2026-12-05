import type { Source } from '../../data/assistantKnowledge'
import { Button } from '../ui/Button'

export function QuestionButtons({ questions, ask }: { questions: readonly string[]; ask: (question: string) => void }) {
  return <ul className="assistant-question-list" role="list">{questions.map((question) => (
    <li key={question}><Button onClick={() => ask(question)}>{question}</Button></li>
  ))}</ul>
}

interface ReplyPart {
  title: string
  text: readonly string[]
  sources: readonly Source[]
}

export function AssistantReply({ parts, followLink }: { parts: readonly ReplyPart[]; followLink: (href: string) => void }) {
  return (
    <div className="assistant-answer">
      {parts.map(({ title, text, sources }) => (
        <section key={title}>
          <h3>{title}</h3>
          {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <ul className="assistant-sources" aria-label="Sources and actions" role="list">
            {sources.map(({ href, label, download }) => (
              <li key={label}><a href={href} download={download} onClick={() => followLink(href)}
                target={/^https:/.test(href) || (href.endsWith('.pdf') && !download) ? '_blank' : undefined}
                rel="noopener noreferrer">{label}</a></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
