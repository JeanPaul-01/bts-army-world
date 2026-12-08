import { useEffect, useRef, useState } from 'react'

const PH = ['Conoce a los siete integrantes', 'Explora toda la discografía', 'Demuestra cuánto sabes en el quiz', 'Vive el regreso 2026 con ARIRANG', 'Únete a la comunidad ARMY 💜']

export function Typewriter() {
  const [i, setI] = useState(0), [n, setN] = useState(0), [del, setDel] = useState(false)
  useEffect(() => {
    const t = PH[i]
    const id = setTimeout(() => {
      if (!del) { n < t.length ? setN(n + 1) : setDel(true) }
      else if (n > 0) setN(n - 1)
      else { setDel(false); setI((i + 1) % PH.length) }
    }, !del && n === t.length ? 1400 : del ? 25 : 55)
    return () => clearTimeout(id)
  }, [i, n, del])
  return <p className="mt-6 h-7 font-display text-xl text-army-500">{PH[i].slice(0, n)}<span className="animate-pulse">|</span></p>
}

export function Counter({ to }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    let s, raf
    const f = (t) => { s ??= t; const p = Math.min(1, (t - s) / 1200); setV(Math.round(to * (1 - (1 - p) ** 3))); if (p < 1) raf = requestAnimationFrame(f) }
    raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf)
  }, [to])
  return <>{v}</>
}

export function Spotlight() {
  const r = useRef(null)
  useEffect(() => {
    const m = (e) => { if (r.current) r.current.style.background = `radial-gradient(500px circle at ${e.clientX}px ${e.clientY}px, rgba(124,77,255,.13), transparent 60%)` }
    addEventListener('mousemove', m); return () => removeEventListener('mousemove', m)
  }, [])
  return <div ref={r} className="pointer-events-none fixed inset-0 z-30" aria-hidden="true" />
}
