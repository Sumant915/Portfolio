import { MessageCircle } from 'lucide-react'
import { lazy, Suspense, useRef, useState } from 'react'
import { Button } from '../ui/Button'

const AssistantPanel = lazy(() => import('./AssistantPanel').then(({ AssistantPanel }) => ({ default: AssistantPanel })))

export function AssistantLauncher({ onOpen }: { onOpen: () => void }) {
  const [loaded, setLoaded] = useState(false)
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)

  return (
    <>
      <Button ref={trigger} className="assistant-launcher" aria-haspopup="dialog" aria-expanded={open} onClick={() => {
        onOpen()
        setLoaded(true)
        setOpen(true)
      }}>
        <MessageCircle size={19} aria-hidden="true" /> <span>Ask Sumantra AI</span>
      </Button>
      {loaded && (
        <Suspense fallback={<p className="assistant-loading" role="status">Opening portfolio guide…</p>}>
          <AssistantPanel open={open} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  )
}
