import { useEffect, useRef, type RefObject } from 'react'

export interface NetworkPointer {
  x: number
  y: number
}

interface NetworkGraphicProps {
  playing: boolean
  pointer: RefObject<NetworkPointer | null>
}

const nodeCount = 136
const goldenAngle = Math.PI * (3 - Math.sqrt(5))
const strokeLevels = 10

// Evenly spaced points with short connections form the sphere.
const nodes = Array.from({ length: nodeCount }, (_, index) => {
  const y = 1 - (2 * (index + 0.5)) / nodeCount
  const radius = Math.sqrt(1 - y * y)
  const angle = goldenAngle * index
  return { x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius }
})

const edges = nodes.flatMap((from, start) =>
  nodes.slice(start + 1).flatMap((to, offset) => {
    const distance = Math.hypot(from.x - to.x, from.y - to.y, from.z - to.z)
    return distance < 0.4 ? [{ start, end: start + offset + 1 }] : []
  }),
)

const strokes = Array.from({ length: strokeLevels * 2 }, (_, index) => {
  const tone = index < strokeLevels ? '0 217 255' : '169 133 255'
  const strength = (index % strokeLevels) / (strokeLevels - 1)
  return { color: `rgb(${tone} / ${0.05 + strength * 0.66})`, width: 0.65 + strength * 0.42 }
})

export function NetworkGraphic({ playing, pointer }: NetworkGraphicProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)
  const tilt = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return

    let size = 0
    let frame = 0
    let previousTime = 0
    let inView = typeof IntersectionObserver === 'undefined'
    const points = nodes.map(() => ({ x: 0, y: 0, depth: 0, near: 0 }))
    const strokeBatches = strokes.map(() => [] as (typeof edges)[number][])

    function draw() {
      if (!context || size === 0) return

      const center = size / 2
      const radius = size * 0.343
      const yaw = elapsed.current * 0.17 + 0.55 + tilt.current.x * 0.55
      const pitch = -0.17 + tilt.current.y * 0.44
      const cosYaw = Math.cos(yaw)
      const sinYaw = Math.sin(yaw)
      const cosPitch = Math.cos(pitch)
      const sinPitch = Math.sin(pitch)
      const target = playing ? pointer.current : null
      const pointerX = (target?.x ?? 0) * size
      const pointerY = (target?.y ?? 0) * size

      nodes.forEach((node, index) => {
        const x = node.x * cosYaw + node.z * sinYaw
        const turnedZ = node.z * cosYaw - node.x * sinYaw
        const y = node.y * cosPitch - turnedZ * sinPitch
        const z = node.y * sinPitch + turnedZ * cosPitch
        const scale = 3.8 / (3.8 - z)
        const point = points[index]

        point.x = center + x * radius * scale
        point.y = center + y * radius * scale
        point.depth = (z + 1) / 2
        point.near = target ? Math.max(0, 1 - Math.hypot(point.x - pointerX, point.y - pointerY) / (radius * 0.68)) : 0
      })

      context.clearRect(0, 0, size, size)
      strokeBatches.forEach((batch) => { batch.length = 0 })

      // Group strokes by tone and intensity to avoid painting each edge separately.
      edges.forEach((edge) => {
        const from = points[edge.start]
        const to = points[edge.end]
        const strength = ((from.depth + to.depth) / 2 + Math.max(from.near, to.near)) / 2
        const tone = (from.x + to.x) / 2 < center ? 0 : strokeLevels

        strokeBatches[tone + Math.round(strength * (strokeLevels - 1))].push(edge)
      })

      strokeBatches.forEach((batch, index) => {
        if (!batch.length) return

        context.strokeStyle = strokes[index].color
        context.lineWidth = strokes[index].width
        context.beginPath()
        batch.forEach(({ start, end }) => {
          context.moveTo(points[start].x, points[start].y)
          context.lineTo(points[end].x, points[end].y)
        })
        context.stroke()
      })

      points.forEach((point, index) => {
        const signal = index % 11 === 0 ? (Math.sin(elapsed.current * 2 + index) + 1) / 2 : 0
        const light = Math.max(signal * 0.65, point.near)
        const tone = point.x < center ? '123 235 255' : '191 170 255'
        const dot = 0.8 + point.depth * 1.2

        if (light > 0.25) {
          context.fillStyle = `rgb(${tone} / ${light * 0.18})`
          context.beginPath()
          context.arc(point.x, point.y, dot + light * 6, 0, Math.PI * 2)
          context.fill()
        }

        context.fillStyle = `rgb(${tone} / ${Math.min(1, 0.22 + point.depth * 0.73 + light * 0.3)})`
        context.beginPath()
        context.arc(point.x, point.y, dot + light * 1.3, 0, Math.PI * 2)
        context.fill()
      })
    }

    function tick(time: number) {
      frame = requestAnimationFrame(tick)
      const target = pointer.current
      if (previousTime && time - previousTime < (target ? 16 : 31)) return

      const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.065) : 0
      previousTime = time
      elapsed.current += delta

      const weight = 1 - Math.exp(-delta * 8)
      tilt.current.x += ((target ? target.x - 0.5 : 0) - tilt.current.x) * weight
      tilt.current.y += ((target ? target.y - 0.5 : 0) - tilt.current.y) * weight
      draw()
    }

    function syncPlayback() {
      const canPlay = playing && inView && !document.hidden
      if (canPlay && !frame) frame = requestAnimationFrame(tick)
      if (!canPlay) {
        cancelAnimationFrame(frame)
        frame = 0
        previousTime = 0
      }
    }

    const resize = new ResizeObserver(([entry]) => {
      size = entry.contentRect.width
      const ratio = Math.min(window.devicePixelRatio || 1, 1.65)
      element.width = Math.round(size * ratio)
      element.height = element.width
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw()
    })
    const visibility = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      element.parentElement?.toggleAttribute('data-offscreen', !inView)
      syncPlayback()
    })

    resize.observe(element)
    visibility?.observe(element)
    document.addEventListener('visibilitychange', syncPlayback)
    syncPlayback()

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visibility?.disconnect()
      document.removeEventListener('visibilitychange', syncPlayback)
    }
  }, [playing, pointer])

  return <canvas ref={canvas} className="network-graphic" width={520} height={520} aria-hidden="true" />
}
