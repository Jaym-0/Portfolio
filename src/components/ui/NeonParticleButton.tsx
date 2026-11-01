import { useEffect, useRef } from 'react'
import type { CSSProperties, MouseEventHandler } from 'react'
import './NeonParticleButton.css'

const DEFAULT_PALETTE = ['#2f6bff', '#8b5cf6', '#d946ef', '#ff8a3d']
const GLYPHS = ['+', '.', '×', '+', '·', '+']

const hexToRgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.replace('#', ''), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

type Particle = {
  x: number; y: number; ch: string; size: number
  a: number; tone: number; ph: number; lit: number
}

export type NeonParticleButtonProps = {
  text?: string
  width?: number
  height?: number
  fontSize?: number
  particleDensity?: number
  glowIntensity?: number
  animationSpeed?: number
  palette?: string[]
  magnetic?: boolean
  pulseOnClick?: boolean
  href?: string
  target?: string
  rel?: string
  id?: string
  'aria-haspopup'?: 'dialog'
  onClick?: MouseEventHandler<HTMLElement>
  className?: string
}

export default function NeonParticleButton({
  text = 'Get Started',
  width = 260,
  height = 64,
  fontSize = 17,
  particleDensity = 1,
  glowIntensity = 1,
  animationSpeed = 1,
  palette = DEFAULT_PALETTE,
  magnetic = true,
  pulseOnClick = true,
  href,
  target,
  rel,
  id,
  'aria-haspopup': ariaHasPopup,
  onClick,
  className = '',
}: NeonParticleButtonProps) {
  const rootRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const C = palette.map(hexToRgb)
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    let w = 0, h = 0, raf = 0, visible = true, alive = true
    let P: Particle[] = []
    const m = { tx: width / 2, ty: height / 2, x: width / 2, y: height / 2, hT: 0, h: 0, mx: 0, my: 0 }
    let ang = 0, ang2 = 0, pulse = -1, last = performance.now()

    const build = () => {
      w = root.offsetWidth; h = root.offsetHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const s = Math.max(7, 12 / Math.sqrt(particleDensity))
      const cols = Math.floor(w / s), rows = Math.floor(h / s)
      const ox = (w - (cols - 1) * s) / 2, oy = (h - (rows - 1) * s) / 2
      P = []
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++)
          P.push({
            x: ox + i * s, y: oy + j * s,
            ch: GLYPHS[(Math.random() * GLYPHS.length) | 0],
            size: 7 + Math.random() * 4,
            a: 0.1 + Math.random() * 0.2,
            tone: Math.random(),
            ph: Math.random() * Math.PI * 2,
            lit: 0,
          })
    }

    const frame = (now: number) => {
      if (!alive) return
      raf = requestAnimationFrame(frame)
      if (!visible) return
      const dt = Math.min((now - last) / 16.67, 3)
      last = now
      const e = 1 - Math.pow(0.82, dt)
      m.x = lerp(m.x, m.tx, e)
      m.y = lerp(m.y, m.ty, e)
      m.h = lerp(m.h, m.hT, 1 - Math.pow(0.9, dt))

      const lean = magnetic && !reduced && m.hT
      const gx = lean ? ((m.tx - w / 2) / w) * 10 : 0
      const gy = lean ? ((m.ty - h / 2) / h) * 6 : 0
      m.mx = lerp(m.mx, gx, 1 - Math.pow(0.88, dt))
      m.my = lerp(m.my, gy, 1 - Math.pow(0.88, dt))

      const sp = animationSpeed
      ang = (ang + 0.01 * sp * dt * (1 + m.h * 0.8)) % (Math.PI * 2)
      ang2 = (ang2 + 0.028 * sp * dt * (1 + m.h * 1.2)) % (Math.PI * 2)
      if (pulse >= 0) { pulse += 0.035 * dt; if (pulse > 1) pulse = -1 }
      const pv = pulse < 0 ? 0 : Math.sin(Math.min(1, pulse) * Math.PI)

      const st = root.style
      st.setProperty('--mx', `${m.x}px`)
      st.setProperty('--my', `${m.y}px`)
      st.setProperty('--hover', m.h.toFixed(3))
      st.setProperty('--angle', `${(ang * 180) / Math.PI}deg`)
      st.setProperty('--angle2', `${(ang2 * 180) / Math.PI}deg`)
      st.setProperty('--tx', `${m.mx.toFixed(2)}px`)
      st.setProperty('--ty', `${m.my.toFixed(2)}px`)
      st.setProperty('--pulse', pv.toFixed(3))

      ctx.clearRect(0, 0, w, h)
      const rad = Math.max(60, h * 1.7), t = now * 0.001 * sp
      const ring = pulse >= 0 ? pulse * w * 0.6 : -1
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      for (const p of P) {
        const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy)
        const warp = 1 + 0.22 * Math.sin(p.ph + t * 1.4 + p.x * 0.05)
        let tg = Math.exp(-((d * d) / (rad * rad * warp)) * 2.2) * m.h
        if (ring >= 0) tg = Math.max(tg, Math.exp(-((d - ring) ** 2) / 260) * (1 - pulse) * 0.9)
        p.lit = lerp(p.lit, tg, 1 - Math.pow(ring >= 0 ? 0.7 : 0.88, dt))

        const idle = reduced ? 0 : 0.04 * Math.sin(t * 0.9 + p.ph)
        const a = Math.min(1, p.a + idle + p.lit * 0.95 * glowIntensity)
        const k = Math.min(1, p.lit * 1.4)
        const ix = ((p.tone + t * 0.05 + p.lit * 0.5) % 1) * C.length
        const i0 = Math.floor(ix), f = ix - i0
        const c1 = C[i0 % C.length], c2 = C[(i0 + 1) % C.length]
        const r = lerp(70 + p.tone * 30, lerp(c1[0], c2[0], f), k)
        const g = lerp(74 + p.tone * 20, lerp(c1[1], c2[1], f), k)
        const b = lerp(110 + p.tone * 50, lerp(c1[2], c2[2], f), k)
        ctx.font = `${p.size * (1 + p.lit * 0.25)}px ui-monospace, Menlo, monospace`
        ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${a.toFixed(3)})`
        ctx.fillText(p.ch, p.x, p.y)
      }
    }

    const pos = (ev: PointerEvent) => {
      const r = root.getBoundingClientRect()
      m.tx = ev.clientX - r.left - m.mx
      m.ty = ev.clientY - r.top - m.my
    }
    const enter = (ev: PointerEvent) => {
      pos(ev)
      if (m.h < 0.02) { m.x = m.tx; m.y = m.ty }
      m.hT = 1
    }
    const leave = () => { m.hT = 0 }
    const down = (ev: PointerEvent) => { pos(ev); m.hT = 1; if (pulseOnClick && !reduced) pulse = 0 }
    const focus = () => { m.tx = w / 2; m.ty = h / 2; m.hT = 1 }

    root.addEventListener('pointerenter', enter)
    root.addEventListener('pointermove', pos)
    root.addEventListener('pointerleave', leave)
    root.addEventListener('pointerdown', down)
    root.addEventListener('focus', focus)
    root.addEventListener('blur', leave)
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting })
    io.observe(root)
    const ro = new ResizeObserver(build)
    ro.observe(root)
    build()
    raf = requestAnimationFrame(frame)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      root.removeEventListener('pointerenter', enter)
      root.removeEventListener('pointermove', pos)
      root.removeEventListener('pointerleave', leave)
      root.removeEventListener('pointerdown', down)
      root.removeEventListener('focus', focus)
      root.removeEventListener('blur', leave)
    }
  }, [palette, particleDensity, glowIntensity, animationSpeed, width, height, magnetic, pulseOnClick])

  const vars = {
    width,
    height,
    '--glow': glowIntensity,
    '--c1': palette[0],
    '--c2': palette[1],
    '--c3': palette[2],
    '--c4': palette[3] || palette[0],
  } as CSSProperties

  const Tag = (href ? 'a' : 'button') as 'a'
  const extra = href ? { href, target, rel } : ({ type: 'button' } as object)

  return (
    <Tag
      ref={rootRef as React.RefObject<HTMLAnchorElement>}
      id={id}
      aria-haspopup={ariaHasPopup}
      className={`npb ${className}`}
      style={vars}
      onClick={onClick}
      {...extra}
    >
      <span className="npb__halo" aria-hidden="true" />
      <span className="npb__border" aria-hidden="true" />
      <span className="npb__comet" aria-hidden="true" />
      <span className="npb__face">
        <canvas ref={canvasRef} className="npb__canvas" aria-hidden="true" />
        <span className="npb__cursor" aria-hidden="true" />
        <span className="npb__label" style={{ fontSize }}>{text}</span>
      </span>
    </Tag>
  )
}