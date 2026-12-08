import { useEffect, useState } from 'react'
import Section from './Section'
import Avatar from './Avatar'
import { MEMBERS } from '../data'
import { useLocal } from '../hooks'

export default function Members() {
  const [sel, setSel] = useState(null)
  const [members] = useLocal('army-members', MEMBERS)
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setSel(null)
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])
  return (
    <Section id="miembros" eyebrow="Los siete" title="Conoce a los integrantes">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {members.map((m) => (
          <button key={m.name} onClick={() => setSel(m)} className="reveal glass group p-5 text-left transition hover:[transform:perspective(700px)_rotateX(4deg)_rotateY(-4deg)_translateY(-4px)] hover:shadow-xl hover:shadow-army-500/20">
            <Avatar m={m} className="mb-4 aspect-square rounded-xl transition group-hover:scale-[1.03]" />
            <h3 className="font-display text-lg font-bold">{m.name}</h3>
            <p className="text-sm text-slate-500">{m.role}</p>
          </button>
        ))}
      </div>
      {sel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5" onClick={() => setSel(null)} role="dialog" aria-modal="true" aria-label={sel.name}>
          <div className="glass w-full max-w-sm bg-white p-6 text-center dark:bg-ink" onClick={(e) => e.stopPropagation()}>
            <Avatar m={sel} text="text-5xl" className="mx-auto mb-4 h-28 w-28 rounded-full" />
            <h3 className="font-display text-2xl font-bold">{sel.name}</h3>
            <p className="mt-1 text-army-500">{sel.role}</p>
            <p className="mt-3 text-sm text-slate-500">Integrante de BTS desde el debut en 2013.</p>
            <button className="btn-primary mt-5" onClick={() => setSel(null)}>Cerrar</button>
          </div>
        </div>
      )}
    </Section>
  )
}
