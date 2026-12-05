import { RotateCcw, Send, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { suggestedQuestions } from '../../data/assistantKnowledge'
import { profile } from '../../data/profile'
import { answerQuestion, maxQuestionLength } from '../../services/assistant/retrieval'
import { Button } from '../ui/Button'
import { AssistantReply, QuestionButtons } from './AssistantReply'
import './assistant.css'

type Reply = NonNullable<ReturnType<typeof answerQuestion>>
type Exchange = { id: number; question: string; answer: Reply }

export function AssistantPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const chatLog = useRef<HTMLDivElement>(null)
  const sequence = useRef(0)
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState<Exchange[]>([])
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const panel = dialog.current
    if (!open || !panel) return
    if (!panel.open) panel.showModal()
    const viewport = window.visualViewport
    function fitViewport() {
      if (!viewport) return
      panel?.style.setProperty('--assistant-height', `${viewport.height}px`)
      panel?.style.setProperty('--assistant-top', `${viewport.offsetTop}px`)
    }
    fitViewport()
    viewport?.addEventListener('resize', fitViewport)
    viewport?.addEventListener('scroll', fitViewport)
    return () => {
      viewport?.removeEventListener('resize', fitViewport)
      viewport?.removeEventListener('scroll', fitViewport)
    }
  }, [open])

  useEffect(() => {
    const log = chatLog.current
    const latestMessage = log?.querySelector('.assistant-exchange:last-child')
    if (log && latestMessage) {
      log.scrollTop += latestMessage.getBoundingClientRect().top - log.getBoundingClientRect().top - 8
    }
  }, [messages])

  function ask(text: string) {
    const answer = answerQuestion(text, profile.resumeUrl ? { url: profile.resumeUrl, filename: profile.resumeFilename } : undefined)
    if (!answer) {
      setNotice(text.trim() ? `Use ${maxQuestionLength} characters or fewer.` : 'Enter a question first.')
      return
    }
    const message = { id: ++sequence.current, question: text.trim(), answer }
    setMessages((previous) => [...previous.slice(-19), message])
    setQuestion('')
    setNotice('')
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    ask(question)
  }

  function clear() {
    setMessages([])
    setQuestion('')
    setNotice('Conversation cleared.')
  }

  function closePanel() {
    dialog.current?.close()
  }

  function followLink(href: string) {
    if (!href.startsWith('#')) return
    dialog.current?.close()
    requestAnimationFrame(() => {
      const target = document.getElementById(href.slice(1))
      if (target && !target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1')
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true })
      }
      target?.focus({ preventScroll: true })
    })
  }

  const latest = messages.at(-1)?.answer
  return (
    <dialog
      className="assistant-panel"
      ref={dialog}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        closePanel()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          closePanel()
        }
      }}
      aria-labelledby="assistant-title"
      aria-describedby="assistant-description"
    >
      <div className="assistant-shell">
        <header className="assistant-header">
          <h2 id="assistant-title">Ask Sumantra AI</h2>
          <Button className="assistant-icon-button" aria-label="Close assistant" onClick={() => dialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </Button>
        </header>
        <p className="assistant-description" id="assistant-description">
          An interactive guide powered by verified portfolio and resume information. It uses local retrieval with prewritten answers.
        </p>
        <div className="assistant-content" ref={chatLog}>
          <div className="assistant-prompts">
            <p>Suggested questions</p>
            <QuestionButtons questions={suggestedQuestions.slice(0, 3)} ask={ask} />
            <details>
              <summary>More questions</summary>
              <QuestionButtons questions={suggestedQuestions.slice(3)} ask={ask} />
            </details>
          </div>
          <div className="assistant-log" role="log" aria-label="Conversation" aria-live="polite" aria-relevant="additions">
            {messages.map(({ id, question, answer }) => (
              <div className="assistant-exchange" key={id}>
                <p className="assistant-user"><span className="sr-only">You asked. </span>{question}</p>
                <AssistantReply parts={answer.parts} followLink={followLink} />
              </div>
            ))}
          </div>
          {latest?.followups.length ? (
            <div className="assistant-followups">
              <p>Ask a follow-up</p>
              <QuestionButtons questions={latest.followups} ask={ask} />
            </div>
          ) : null}
        </div>
        <form className="assistant-form" onSubmit={submit}>
          <label htmlFor="assistant-question">Your question</label>
          <div className="assistant-form-row">
            <input id="assistant-question" autoComplete="off" enterKeyHint="send" maxLength={maxQuestionLength}
              value={question} onChange={(event) => { setQuestion(event.target.value); setNotice('') }} />
            <Button className="button-primary" type="submit"><Send size={16} aria-hidden="true" /> Send</Button>
          </div>
          <div className="assistant-form-footer">
            <p role="status">{notice || 'Messages stay in this tab.'}</p>
            <Button className="assistant-clear" onClick={clear}><RotateCcw size={14} aria-hidden="true" /> Clear chat</Button>
          </div>
        </form>
      </div>
    </dialog>
  )
}
