import { Copy, Mail } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { Button } from '../ui/Button'

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', maxLength: 100 },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', maxLength: 160 },
  { name: 'subject', label: 'Subject', type: 'text', maxLength: 120 },
  { name: 'message', label: 'Message', maxLength: 1400 },
] as const

type FieldName = (typeof fields)[number]['name']
type Errors = Partial<Record<FieldName, string>>

function validate(form: HTMLFormElement) {
  const details = new FormData(form)
  const read = (name: FieldName) => String(details.get(name) ?? '').trim()
  const values = { name: read('name'), email: read('email'), subject: read('subject'), message: read('message') }
  const errors: Errors = {}

  for (const { name, label, maxLength } of fields) {
    if (!values[name]) errors[name] = `Enter your ${label.toLowerCase()}.`
    else if (values[name].length > maxLength) errors[name] = `Use ${maxLength} characters or fewer.`
  }

  const email = form.elements.namedItem('email')
  if (values.email && email instanceof HTMLInputElement && email.validity.typeMismatch) {
    errors.email = 'Enter an email address in the format name@domain.com.'
  }

  return { values, errors }
}

export function ContactForm({ email }: { email: string }) {
  const [errors, setErrors] = useState<Errors>({})
  const [draft, setDraft] = useState('')
  const [feedback, setFeedback] = useState('')
  const [copying, setCopying] = useState(false)
  const prepared = useRef(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (prepared.current) return

    const form = event.currentTarget
    const { values, errors: validation } = validate(form)
    const firstError = fields.find(({ name }) => validation[name])
    if (firstError) {
      flushSync(() => setErrors(validation))
      const control = form.elements.namedItem(firstError.name)
      if (control instanceof HTMLElement) control.focus()
      setFeedback('Review the highlighted fields before preparing the email.')
      return
    }
    setErrors({})

    const subject = values.subject.replace(/[\r\n]+/g, ' ')
    const body = `Name: ${values.name}\nReply to: ${values.email}\n\n${values.message}`.replace(/\r?\n/g, '\r\n')
    const params = new URLSearchParams({ subject, body }).toString().replaceAll('+', '%20')
    const url = `mailto:${encodeURIComponent(email).replace('%40', '@')}?${params}`

    prepared.current = true
    setDraft(`To: ${email}\nSubject: ${subject}\n\n${body}`)
    if (url.length > 1900) {
      setFeedback('Your draft is ready. Copy it into your email app.')
      return
    }

    try {
      window.location.assign(url)
      setFeedback('Email draft prepared. Review and send it in your email app, or copy the draft.')
    } catch {
      setFeedback('The email app could not open. Copy the draft to send it manually.')
    }
  }

  function update(name: FieldName) {
    prepared.current = false
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
    setDraft('')
    setFeedback('')
  }

  async function copyDraft() {
    setCopying(true)
    try {
      await navigator.clipboard.writeText(draft)
      setFeedback('Draft copied. Paste it into your email app to send it.')
    } catch {
      setFeedback('Clipboard access is unavailable. Select and copy the draft below.')
    } finally {
      setCopying(false)
    }
  }

  return (
    <form className="contact-form" aria-labelledby="contact-message-title" noValidate onSubmit={submit}>
      <div className="contact-fields">
        {fields.map(({ name, label, maxLength, ...options }) => {
          const id = `contact-field-${name}`
          const props = {
            id, name, maxLength, required: true,
            onChange: () => update(name),
            'aria-invalid': errors[name] ? true : undefined,
            'aria-describedby': errors[name] ? `${id}-error` : undefined,
          }

          return (
            <div className="contact-field" data-field={name} key={name}>
              <label htmlFor={id}>{label}</label>
              {name === 'message' ? <textarea {...props} rows={5} /> : <input {...props} {...options} />}
              {errors[name] && <p id={`${id}-error`} className="contact-error">{errors[name]}</p>}
            </div>
          )
        })}
      </div>
      <div className="contact-actions">
        <Button className="button-primary" type="submit" aria-disabled={Boolean(draft)}>
          <Mail aria-hidden="true" size={17} /> Prepare email
        </Button>
        {draft && <Button onClick={() => void copyDraft()} disabled={copying}><Copy aria-hidden="true" size={16} /> {copying ? 'Copying…' : 'Copy draft'}</Button>}
      </div>
      <p className="contact-feedback" role="status">{feedback}</p>
      {draft && feedback.startsWith('Clipboard access') && (
        <label className="contact-field">Draft to copy<textarea readOnly value={draft} rows={6} /></label>
      )}
    </form>
  )
}
