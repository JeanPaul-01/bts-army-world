import Section from './Section'
import { NEWS } from '../data'
import { useLocal } from '../hooks'

const TAGC = { Evento: 'from-army-500 to-pink-army', Comunidad: 'from-emerald-500 to-teal-400', Aviso: 'from-amber-500 to-orange-400' }

export default function News() {
  const [news] = useLocal('army-news-v2', NEWS)
  return (
    <Section id="novedades" eyebrow="Agenda" title="Novedades y eventos de la comunidad">
      <div className="grid gap-5 md:grid-cols-3">
        {[...news].sort((a, b) => a.date.localeCompare(b.date)).map((n) => (
          <article key={n.id} className="reveal glass p-5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-army-500/20">
            <span className={`rounded-full bg-gradient-to-r ${TAGC[n.tag] || TAGC.Evento} px-3 py-1 text-xs font-bold text-white`}>{n.tag}</span>
            <h3 className="mt-3 font-display text-lg font-bold">{n.title}</h3>
            <p className="mt-1 text-xs font-bold text-army-500">{n.date}</p>
            <p className="mt-2 text-sm text-slate-500">{n.text}</p>
          </article>
        ))}
      </div>
      {!news.length && <p className="text-center text-slate-500">Aún no hay novedades.</p>}
    </Section>
  )
}
