import { useMemo, useState } from 'react'
import Section from './Section'
import { ALBUMS } from '../data'
import { useLocal } from '../hooks'


export default function Discography() {
  const [albums] = useLocal('army-albums-v2', ALBUMS)
  const TYPES = ['Todos', ...new Set(albums.map((a) => a.type))]
  const [q, setQ] = useState('')
  const [type, setType] = useState('Todos')
  const [desc, setDesc] = useState(false)
  const list = useMemo(() =>
    albums.filter((a) => (type === 'Todos' || a.type === type) && a.title.toLowerCase().includes(q.toLowerCase()))
      .sort((a, b) => (desc ? b.year - a.year : a.year - b.year)), [albums, q, type, desc])
  return (
    <Section id="discografia" eyebrow="Línea de tiempo" title="Discografía">
      <div className="reveal mb-6 flex flex-wrap gap-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar álbum…" aria-label="Buscar álbum"
          className="glass min-w-[200px] flex-1 px-4 py-3 text-sm outline-none focus:border-army-500" />
        <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Filtrar por tipo" className="glass px-4 py-3 text-sm">
          {TYPES.map((t) => <option key={t} className="text-black">{t}</option>)}
        </select>
        <button onClick={() => setDesc(!desc)} className="btn-ghost">{desc ? 'Más recientes ↓' : 'Más antiguos ↑'}</button>
      </div>
      <p className="mb-4 text-sm text-slate-500">{list.length} resultado(s)</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((a, i) => (
          <article key={a.title} className="glass overflow-hidden transition hover:-translate-y-1 hover:shadow-xl hover:shadow-army-500/10">
            {a.cover ? (
              <img src={a.cover} alt={`Portada del álbum ${a.title}`} loading="lazy" className="aspect-square w-full object-cover" />
            ) : (
              <div className="aspect-square w-full" role="img" aria-label={`Portada pendiente para ${a.title}`} style={{ background: `linear-gradient(120deg, hsl(${(a.year * 23 + i * 31) % 360} 75% 50%), hsl(${(a.year * 23 + i * 31 + 60) % 360} 75% 35%))` }} />
            )}
            <div className="p-4">
              <span className="text-xs font-bold text-army-500">{a.year} · {a.type}</span>
              <h3 className="mt-1 font-display font-bold leading-snug">{a.title}</h3>
            </div>
          </article>
        ))}
      </div>
      {!list.length && <p className="py-10 text-center text-slate-500">Sin resultados 💔</p>}
    </Section>
  )
}
