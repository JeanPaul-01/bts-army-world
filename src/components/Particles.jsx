import { useEffect, useRef } from 'react'

export default function Particles() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d')
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let w, h, raf, mouse = { x: -999, y: -999 }
    const ps = [...Array(70)].map(() => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.0006, vy: (Math.random() - 0.5) * 0.0006, r: Math.random() * 2 + 1 }))
    const size = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight }
    size()
    const move = (e) => { const b = c.getBoundingClientRect(); mouse = { x: e.clientX - b.left, y: e.clientY - b.top } }
    addEventListener('resize', size); addEventListener('mousemove', move)
    const line = (a, b, c2, d, col) => { x.strokeStyle = col; x.beginPath(); x.moveTo(a, b); x.lineTo(c2, d); x.stroke() }
    const draw = () => {
      x.clearRect(0, 0, w, h)
      ps.forEach((p, i) => {
        p.x = (p.x + p.vx + 1) % 1; p.y = (p.y + p.vy + 1) % 1
        const px = p.x * w, py = p.y * h
        x.fillStyle = 'rgba(182,156,255,.8)'; x.beginPath(); x.arc(px, py, p.r, 0, 6.28); x.fill()
        for (let j = i + 1; j < ps.length; j++) {
          const qx = ps[j].x * w, qy = ps[j].y * h, d = Math.hypot(px - qx, py - qy)
          if (d < 110) line(px, py, qx, qy, `rgba(124,77,255,${0.25 * (1 - d / 110)})`)
        }
        const dm = Math.hypot(px - mouse.x, py - mouse.y)
        if (dm < 160) line(px, py, mouse.x, mouse.y, `rgba(255,95,162,${0.5 * (1 - dm / 160)})`)
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('mousemove', move) }
  }, [])
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />
}
