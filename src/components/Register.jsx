import { useState } from 'react'
import Section from './Section'
import { MEMBERS } from '../data'
import { useLocal } from '../hooks'

const COUNTRIES = ['Perú', 'México', 'Chile', 'Colombia', 'Argentina', 'España', 'Otro']

export default function Register() {
  const [fans, setFans] = useLocal('army-fans', [])
  const [members] = useLocal('army-members', MEMBERS)
  const [f, setF] = useState({ name: '', email: '', country: 'Perú', fav: members[0]?.name || '', terms: false })
  const [err, setErr] = useState('')
  const [done, setDone] = useState(null)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const submit = (e) => {
    e.preventDefault()
    if (f.name.trim().length < 3) return setErr('Ingresa tu nombre (mínimo 3 letras).')
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('Correo electrónico inválido.')
    if (fans.some((x) => x.email.toLowerCase() === f.email.toLowerCase())) return setErr('Este correo ya está registrado.')
    if (!f.terms) return setErr('Debes aceptar los términos de la comunidad.')
    const fan = { id: Date.now(), name: f.name.trim(), email: f.email.trim(), country: f.country, fav: f.fav, date: new Date().toISOString() }
    setFans([fan, ...fans]); setDone(fans.length + 1); setErr('')
  }
  const input = 'w-full rounded-xl border border-army-500/30 bg-transparent px-4 py-3 text-sm outline-none focus:border-army-500'

  return (
    <Section id="registro" eyebrow="Únete" title="Registro de fans ARMY">
      <div className="reveal mx-auto max-w-xl">
        {done ? (
          <div className="glass p-8 text-center">
            <p className="text-5xl">🎉</p>
            <h3 className="mt-3 font-display text-2xl font-bold">¡Bienvenida, ARMY #{done}!</h3>
            <p className="text-slate-500">Tu registro quedó guardado y el administrador ya puede verlo.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="glass space-y-3 p-6" noValidate>
            <input className={input} placeholder="Nombre completo" aria-label="Nombre" value={f.name} onChange={set('name')} />
            <input className={input} type="email" placeholder="Correo electrónico" aria-label="Correo" value={f.email} onChange={set('email')} />
            <div className="grid gap-3 sm:grid-cols-2">
              <select className={input} aria-label="País" value={f.country} onChange={set('country')}>{COUNTRIES.map((c) => <option key={c} className="text-black">{c}</option>)}</select>
              <select className={input} aria-label="Integrante favorito" value={f.fav} onChange={set('fav')}>{members.map((m) => <option key={m.name} className="text-black">{m.name}</option>)}</select>
            </div>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.terms} onChange={set('terms')} /> Acepto las normas de respeto de la comunidad</label>
            {err && <p role="alert" className="text-sm text-red-500">{err}</p>}
            <button className="btn-primary w-full">Registrarme 💜</button>
          </form>
        )}
      </div>
    </Section>
  )
}
