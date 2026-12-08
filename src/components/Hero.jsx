import { useEffect, useState } from 'react'
import Particles from './Particles'
import { Typewriter, Counter } from './Fx'
import { useLocal } from '../hooks'
import { MEMBERS, ALBUMS } from '../data'

function target() {
  const n = new Date(); let t = new Date(n.getFullYear(), 5, 13)
  if (t < n) t = new Date(n.getFullYear() + 1, 5, 13)
  return t
}
function left(t) {
  const d = Math.max(0, t - new Date())
  return { Días: Math.floor(d / 864e5), Horas: Math.floor(d / 36e5) % 24, Min: Math.floor(d / 6e4) % 60, Seg: Math.floor(d / 1e3) % 60 }
}

export default function Hero() {
  const [fans] = useLocal('army-fans', [])
  const [group] = useLocal('army-group', '')
  const [members] = useLocal('army-members', MEMBERS)
  const [albums] = useLocal('army-albums-v2', ALBUMS)
  const [t] = useState(target)
  const [c, setC] = useState(left(t))
  useEffect(() => { const i = setInterval(() => setC(left(t)), 1000); return () => clearInterval(i) }, [t])
  return (
    <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <Particles />
      <div className="absolute -left-20 top-20 h-96 w-96 animate-float rounded-full bg-army-500/30 blur-3xl" />
      <div className="absolute -right-20 bottom-10 h-96 w-96 animate-glow rounded-full bg-pink-army/25 blur-3xl" />
      <div className="container-x relative text-center">
        <p className="reveal mx-auto mb-5 w-fit rounded-full border border-army-500/40 px-4 py-1 text-xs font-bold uppercase tracking-[.3em] text-army-500">
          Comunidad de fans · Borahae 💜
        </p>
        <h1 className="reveal font-display text-5xl font-bold leading-tight md:text-7xl">
          Bienvenido a <span className="gradient-text">BTS ARMY World</span>
        </h1>
        <p className="reveal mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
          Un universo para ARMYs: conoce a los siete integrantes, recorre la discografía, pon a prueba tu conocimiento y deja tu mensaje en la comunidad.
        </p>
        <Typewriter />
        <div className="reveal mt-8 flex flex-wrap justify-center gap-3">
          <a href="#miembros" className="btn-primary">Conocer a BTS</a>
          <a href="#comunidad" className="btn-ghost">Unirme a la comunidad</a>
        </div>
        <div className="reveal mx-auto mt-14 max-w-xl">
          <p className="mb-3 text-sm font-medium text-slate-500">Cuenta regresiva al aniversario de debut · 13 de junio</p>
          <div className="grid grid-cols-4 gap-3" role="timer" aria-live="off">
            {Object.entries(c).map(([k, v]) => (
              <div key={k} className="glass py-4">
                <div className="font-display text-3xl font-bold tabular-nums md:text-4xl">{String(v).padStart(2, '0')}</div>
                <div className="text-xs uppercase tracking-widest text-army-500">{k}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[[members.length, 'Integrantes'], [albums.length, 'Lanzamientos'], [fans.length, 'Fans registrados'], [new Date().getFullYear() - 2013, 'Años de historia']].map(([n, l]) => (
            <div key={l}><div className="gradient-text font-display text-3xl font-bold"><Counter to={n} /></div><div className="text-sm text-slate-500">{l}</div></div>
          ))}
        </div>
        <div className="reveal mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl border border-army-500/30 shadow-2xl shadow-army-500/30">
          <img src={group || '/img/grupo.jpg'} alt="BTS" className="w-full object-cover" onError={(e) => { e.currentTarget.parentElement.style.display = 'none' }} />
        </div>
      </div>
    </section>
  )
}
