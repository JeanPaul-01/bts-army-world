import { useState } from 'react'
import Section from './Section'
import { QUIZ } from '../data'
import { useLocal } from '../hooks'

function Quiz() {
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [pick, setPick] = useState(null)
  const done = i >= QUIZ.length
  const next = () => { setI(i + 1); setPick(null) }
  const answer = (k) => { if (pick !== null) return; setPick(k); if (k === QUIZ[i].a) setScore(score + 1) }
  if (done) return (
    <div className="glass p-6 text-center">
      <p className="text-5xl">{score >= 4 ? '🏆' : '💜'}</p>
      <h3 className="mt-3 font-display text-2xl font-bold">{score}/{QUIZ.length} aciertos</h3>
      <p className="text-slate-500">{score >= 4 ? '¡Eres una ARMY de nivel experto!' : '¡Sigue aprendiendo, ARMY!'}</p>
      <button className="btn-primary mt-5" onClick={() => { setI(0); setScore(0); setPick(null) }}>Reintentar</button>
    </div>
  )
  const cur = QUIZ[i]
  return (
    <div className="glass p-6">
      <div className="mb-4 h-1.5 rounded-full bg-army-500/20"><div className="h-full rounded-full bg-army-500 transition-all" style={{ width: `${(i / QUIZ.length) * 100}%` }} /></div>
      <p className="text-xs font-bold text-army-500">Pregunta {i + 1} de {QUIZ.length}</p>
      <h3 className="my-3 font-display text-xl font-bold">{cur.q}</h3>
      <div className="grid gap-2">
        {cur.o.map((o, k) => {
          const state = pick === null ? '' : k === cur.a ? 'border-green-500 bg-green-500/15' : k === pick ? 'border-red-500 bg-red-500/15' : 'opacity-50'
          return <button key={o} onClick={() => answer(k)} className={`rounded-xl border border-army-500/30 px-4 py-3 text-left text-sm transition hover:bg-army-500/10 ${state}`}>{o}</button>
        })}
      </div>
      {pick !== null && <button className="btn-primary mt-4" onClick={next}>Siguiente →</button>}
    </div>
  )
}

function Wall() {
  const [msgs, setMsgs] = useLocal('army-wall', [{ id: 1, name: 'Equipo ARMY', text: '¡Bienvenidas y bienvenidos! Dejen su mensaje 💜' }])
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const send = () => {
    if (!text.trim()) return
    setMsgs([{ id: Date.now(), name: name.trim() || 'ARMY anónima', text: text.trim().slice(0, 200) }, ...msgs].slice(0, 30))
    setText('')
  }
  return (
    <div className="glass p-6">
      <h3 className="mb-4 font-display text-xl font-bold">Muro de la comunidad</h3>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Tu nombre" aria-label="Tu nombre" className="mb-2 w-full rounded-xl border border-army-500/30 bg-transparent px-4 py-2 text-sm outline-none" />
      <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={200} rows={2} placeholder="Escribe tu mensaje…" aria-label="Mensaje" className="w-full rounded-xl border border-army-500/30 bg-transparent px-4 py-2 text-sm outline-none" />
      <button className="btn-primary mt-2" onClick={send}>Publicar</button>
      <ul className="mt-5 max-h-64 space-y-3 overflow-auto pr-1">
        {msgs.map((m) => (
          <li key={m.id} className="rounded-xl bg-army-500/10 p-3 text-sm">
            <b className="text-army-500">{m.name}</b>
            <p>{m.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Community() {
  return (
    <Section id="comunidad" eyebrow="Zona ARMY" title="Quiz y muro de mensajes">
      <div className="reveal grid gap-6 md:grid-cols-2"><Quiz /><Wall /></div>
    </Section>
  )
}
