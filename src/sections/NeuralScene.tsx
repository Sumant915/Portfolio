import { BrainCircuit, Layers, Pause, Play, Terminal, Workflow } from 'lucide-react'
import { useRef, type PointerEvent } from 'react'
import { Button } from '../components/ui/Button'
import { NetworkGraphic, type NetworkPointer } from '../components/ui/NetworkGraphic'
import { profile } from '../data/profile'

const orbitIcons = [BrainCircuit, Terminal, Layers, Workflow]

interface NeuralSceneProps {
  playing: boolean
  showMotionControl: boolean
  onToggleMotion: () => void
}

export function NeuralScene({ playing, showMotionControl, onToggleMotion }: NeuralSceneProps) {
  const pointer = useRef<NetworkPointer | null>(null)

  function updatePointer(event: PointerEvent<HTMLDivElement>) {
    if (!playing || event.pointerType !== 'mouse') return

    const bounds = event.currentTarget.getBoundingClientRect()
    pointer.current = {
      x: (event.clientX - bounds.left) / bounds.width,
      y: (event.clientY - bounds.top) / bounds.height,
    }
  }

  return (
    <div className="hero-visual">
      <div className="hero-visual-header">
        <span className="hero-visual-label">Neural network</span>
        {showMotionControl && (
          <Button className="hero-motion-control" onClick={() => {
            pointer.current = null
            onToggleMotion()
          }}>
            {playing ? <Pause aria-hidden="true" size={15} /> : <Play aria-hidden="true" size={15} />}
            {playing ? 'Pause' : 'Play'}
            <span className="sr-only"> animation</span>
          </Button>
        )}
      </div>
      <div
        className="hero-network"
        onPointerMove={updatePointer}
        onPointerLeave={() => { pointer.current = null }}
        onPointerCancel={() => { pointer.current = null }}
      >
        <div className="hero-network-grid" aria-hidden="true" />
        <div className="hero-orbit-track hero-orbit-track-inner" aria-hidden="true" />
        <div className="hero-orbit-track hero-orbit-track-outer" aria-hidden="true" />
        <NetworkGraphic playing={playing} pointer={pointer} />
        {profile.portraitUrl && (
          <img
            className="hero-portrait"
            src={profile.portraitUrl}
            alt={`Portrait of ${profile.name}`}
            decoding="async"
            width={144}
            height={144}
          />
        )}
        <div className="hero-orbit" aria-hidden="true">
          {orbitIcons.map((Icon, index) => (
            <div className={`hero-satellite hero-satellite-${index + 1}`} key={index}>
              <span><Icon aria-hidden="true" /></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
