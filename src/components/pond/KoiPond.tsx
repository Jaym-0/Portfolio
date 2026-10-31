import { useEffect, useRef } from 'react'
import { KoiRenderer } from './renderer'
import { World, type Box } from './world'

const STEP = 1 / 60
const MAX_STEPS = 4
const INTERACTIVE = "a, button, input, textarea, select, label, [role='button'], [data-pond-ignore], [data-pond-dim], [data-pond-avoid]"
const DIM_TARGETS = '[data-pond-dim], [data-pond-avoid]'
const AVOID_TARGETS = '[data-pond-avoid]'
const MEASURE_EVERY_FRAMES = 30
const MERGE_GAP_PX = 160

function mergeNearby(boxes: Box[]) {
  const merged: Box[] = []
  for (const box of [...boxes].sort((a, b) => a.top - b.top)) {
    const nearby = merged.find(
      (entry) => box.top - entry.bottom < MERGE_GAP_PX && box.left - entry.right < MERGE_GAP_PX && entry.left - box.right < MERGE_GAP_PX,
    )
    if (!nearby) {
      merged.push({ ...box })
      continue
    }
    nearby.left = Math.min(nearby.left, box.left)
    nearby.right = Math.max(nearby.right, box.right)
    nearby.bottom = Math.max(nearby.bottom, box.bottom)
  }
  return merged
}

class PondEngine {
  private world = new World()
  private renderer: KoiRenderer
  private frameId = 0
  private last = 0
  private accumulator = 0
  private frames = 0
  private lastPointerTime = 0
  private visible = true
  private disposed = false
  private reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  private resizeObserver = new ResizeObserver(() => this.resize())
  private intersectionObserver = new IntersectionObserver(([entry]) => {
    this.visible = entry.isIntersecting
    this.schedule()
  })

  constructor(private canvas: HTMLCanvasElement) {
    this.renderer = new KoiRenderer(canvas)
    this.resizeObserver.observe(canvas)
    this.intersectionObserver.observe(canvas)
    this.reducedMotion.addEventListener('change', this.schedule)
    window.addEventListener('pointermove', this.onPointerMove, { passive: true })
    window.addEventListener('click', this.onClick)
    document.documentElement.addEventListener('pointerleave', this.onPointerLeave)
    window.addEventListener('blur', this.onPointerLeave)
    this.resize()
    this.schedule()
  }

  destroy() {
    this.disposed = true
    cancelAnimationFrame(this.frameId)
    this.resizeObserver.disconnect()
    this.intersectionObserver.disconnect()
    this.reducedMotion.removeEventListener('change', this.schedule)
    window.removeEventListener('pointermove', this.onPointerMove)
    window.removeEventListener('click', this.onClick)
    document.documentElement.removeEventListener('pointerleave', this.onPointerLeave)
    window.removeEventListener('blur', this.onPointerLeave)
  }

  private resize() {
    const rect = this.canvas.getBoundingClientRect()
    if (rect.width < 1 || rect.height < 1) return
    this.renderer.resize(rect.width, rect.height, Math.min(window.devicePixelRatio || 1, 2))
    this.world.resize(rect.width, rect.height)
    this.measureContent()
    if (this.reducedMotion.matches) this.drawStill()
  }

  private schedule = () => {
    cancelAnimationFrame(this.frameId)
    if (this.disposed || !this.visible) return
    if (this.reducedMotion.matches) {
      this.drawStill()
      return
    }
    this.last = performance.now()
    this.frameId = requestAnimationFrame(this.frame)
  }

  private measureContent() {
    const origin = this.canvas.getBoundingClientRect()
    const measure = (selector: string) => Array.from(document.querySelectorAll(selector), (element) => {
      const rect = element.getBoundingClientRect()
      return {
        left: rect.left - origin.left,
        top: rect.top - origin.top,
        right: rect.right - origin.left,
        bottom: rect.bottom - origin.top,
      }
    })
    this.renderer.setDimBoxes(mergeNearby(measure(DIM_TARGETS)))
    this.world.avoid = mergeNearby(measure(AVOID_TARGETS))
  }

  private frame = (now: number) => {
    const dt = Math.min(0.1, (now - this.last) / 1000)
    this.last = now
    this.accumulator += dt
    let steps = 0
    while (this.accumulator >= STEP && steps < MAX_STEPS) {
      this.world.step(STEP)
      this.accumulator -= STEP
      steps++
    }
    if (steps === MAX_STEPS) this.accumulator = 0
    if (++this.frames % MEASURE_EVERY_FRAMES === 0) this.measureContent()
    this.renderer.render(this.world, dt)
    this.frameId = requestAnimationFrame(this.frame)
  }

  private drawStill() {
    if (this.world.time < 4) {
      for (let i = 0; i < 240; i++) this.world.step(STEP)
    }
    this.measureContent()
    this.renderer.render(this.world, STEP)
  }

  private toLocal(event: MouseEvent) {
    const rect = this.canvas.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    return { x, y, inside: x >= 0 && y >= 0 && x <= rect.width && y <= rect.height }
  }

  private onPointerMove = (event: PointerEvent) => {
    const { x, y, inside } = this.toLocal(event)
    const pointer = this.world.pointer
    const elapsed = Math.max(1, event.timeStamp - this.lastPointerTime) / 1000
    const speed = Math.hypot(x - pointer.x, y - pointer.y) / elapsed
    pointer.speed += (Math.min(speed, 5000) - pointer.speed) * 0.5
    this.lastPointerTime = event.timeStamp
    pointer.x = x
    pointer.y = y
    pointer.active = inside && event.pointerType !== 'touch'
  }

  private onClick = (event: MouseEvent) => {
    if (this.reducedMotion.matches) return
    if (event.composedPath().some((node) => node instanceof Element && node.matches(INTERACTIVE))) return
    if (window.getSelection()?.toString()) return
    const { x, y, inside } = this.toLocal(event)
    if (inside) this.world.feed(x, y)
  }

  private onPointerLeave = () => {
    this.world.pointer.active = false
    this.world.pointer.speed = 0
  }
}

export function KoiPond() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const engine = new PondEngine(canvas)
    return () => engine.destroy()
  }, [])

  return <canvas ref={canvasRef} className="pond-canvas" aria-hidden="true" />
}
