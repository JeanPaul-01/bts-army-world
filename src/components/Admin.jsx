import { useState } from 'react'
import { useLocal } from '../hooks'
import Avatar from './Avatar'
import { MEMBERS, ALBUMS, NEWS } from '../data'

const TABS = ['Resumen', 'Fans', 'Miembros', 'Discografía', 'Novedades', 'Muro', 'Actividad', 'Ajustes']
const inp = 'rounded-xl border border-army-500/30 bg-transparent px-3 py-2 text-sm outline-none focus:border-army-500'

function pickImg(e, cb, max = 480) {
  const f = e.target.files[0]
  if (!f) return
  const r = new FileReader()
  r.onload = () => {
    const im = new Image()
    im.onload = () => {
      const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas')
      c.width = im.width * k; c.height = im.height * k
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height)
      cb(c.toDataURL('image/jpeg', 0.8))
    }
    im.src = r.result
  }
  r.readAsDataURL(f); e.target.value = ''
}

function Login({ onOk }) {
  const [u, setU] = useState(''); const [p, setP] = useState(''); const [e, setE] = useState(false)
  const go = (ev) => {
    ev.preventDefault()
    if (u === 'admin' && p === (localStorage.getItem('army-pass') || 'army2026')) { sessionStorage.setItem('army-admin', '1'); onOk() } else setE(true)
  }
  return (
    <div className="flex min-h-screen items-center justify-center p-5">
      <form onSubmit={go} className="glass w-full max-w-sm space-y-3 p-8">
        <h1 className="font-display text-2xl font-bold">Panel <span className="gradient-text">Admin</span> 🔒</h1>
        <input className={`${inp} w-full`} placeholder="Usuario" aria-label="Usuario" value={u} onChange={(e) => setU(e.target.value)} />
        <input className={`${inp} w-full`} type="password" placeholder="Contraseña" aria-label="Contraseña" value={p} onChange={(e) => setP(e.target.value)} />
        {e && <p role="alert" className="text-sm text-red-500">Credenciales incorrectas.</p>}
        <button className="btn-primary w-full">Ingresar</button>
        <p className="text-xs text-slate-500">Demo: admin / army2026 (autenticación simulada en el navegador).</p>
        <a href="#inicio" className="block text-center text-sm text-army-500">← Volver al sitio</a>
      </form>
    </div>
  )
}

const Kpi = ({ n, l, i }) => (
  <div className="glass p-5"><div className="text-2xl">{i}</div><div className="gradient-text font-display text-4xl font-bold">{n}</div><div className="text-sm text-slate-500">{l}</div></div>
)

function Bars({ data }) {
  const max = Math.max(1, ...data.map((d) => d[1]))
  return (
    <div className="space-y-2">{data.map(([k, v]) => (
      <div key={k} className="flex items-center gap-3 text-sm">
        <span className="w-24 shrink-0">{k}</span>
        <div className="h-4 flex-1 rounded-full bg-army-500/10"><div className="h-full rounded-full bg-gradient-to-r from-army-500 to-pink-army transition-all duration-700" style={{ width: `${(v / max) * 100}%` }} /></div>
        <b className="w-6 text-right">{v}</b>
      </div>
    ))}</div>
  )
}

function Donut({ data }) {
  const total = data.reduce((s, d) => s + d[1], 0)
  if (!total) return <p className="text-sm text-slate-500">Sin datos aún.</p>
  const R = 40, C = 2 * Math.PI * R
  let acc = 0
  const col = (i) => `hsl(${265 + i * 40} 80% 60%)`
  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 100 100" className="h-32 w-32 -rotate-90">
        {data.map(([k, v], i) => { const len = (v / total) * C; const el = <circle key={k} cx="50" cy="50" r={R} fill="none" strokeWidth="16" stroke={col(i)} strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-acc} />; acc += len; return el })}
      </svg>
      <ul className="text-xs">{data.map(([k, v], i) => <li key={k}><span style={{ color: col(i) }}>●</span> {k} ({v})</li>)}</ul>
    </div>
  )
}

function Line({ data }) {
  const max = Math.max(1, ...data.map((d) => d[1]))
  const X = (i) => (i / (data.length - 1)) * 280 + 10, Y = (v) => 90 - (v / max) * 70
  return (
    <svg viewBox="0 0 300 110" className="w-full">
      <polyline points={data.map((d, i) => `${X(i)},${Y(d[1])}`).join(' ')} fill="none" stroke="#7c4dff" strokeWidth="3" strokeLinejoin="round" />
      {data.map((d, i) => <circle key={i} cx={X(i)} cy={Y(d[1])} r="3.5" fill="#ff5fa2" />)}
      {data.map((d, i) => <text key={'t' + i} x={X(i)} y="106" fontSize="8" textAnchor="middle" fill="currentColor">{d[0]}</text>)}
    </svg>
  )
}

function PassChange({ note }) {
  const [p, setP] = useState(''), [m, setM] = useState('')
  const save = () => {
    if (p.length < 6) return setM('Mínimo 6 caracteres.')
    localStorage.setItem('army-pass', p); note('Contraseña de admin actualizada'); setP(''); setM('Contraseña actualizada ✅')
  }
  return (
    <div className="flex w-full flex-wrap items-center gap-2">
      <input type="password" className={`${inp} w-56`} placeholder="Nueva contraseña" aria-label="Nueva contraseña" value={p} onChange={(e) => setP(e.target.value)} />
      <button className="btn-ghost !py-2" onClick={save}>Cambiar contraseña</button><span className="text-sm text-slate-500">{m}</span>
    </div>
  )
}

export default function Admin() {
  const [ok, setOk] = useState(() => sessionStorage.getItem('army-admin') === '1')
  const [tab, setTab] = useState(0)
  const [fans, setFans] = useLocal('army-fans', [])
  const [members, setMembers] = useLocal('army-members', MEMBERS)
  const [albums, setAlbums] = useLocal('army-albums-v2', ALBUMS)
  const [wall, setWall] = useLocal('army-wall', [])
  const [news, setNews] = useLocal('army-news-v2', NEWS)
  const [log, setLog] = useLocal('army-log', [])
  const [group, setGroup] = useLocal('army-group', '')
  const note = (t) => setLog([{ t, d: new Date().toISOString() }, ...log].slice(0, 30))
  const [q, setQ] = useState('')
  const [na, setNa] = useState({ title: '', year: 2024, type: 'Álbum', cover: '' })
  const [nn, setNn] = useState({ title: '', tag: 'Evento', date: '2026-12-31', text: '' })
  if (!ok) return <Login onOk={() => setOk(true)} />

  const byFav = members.map((m) => [m.name, fans.filter((f) => f.fav === m.name).length])
  const byCountry = Object.entries(fans.reduce((a, f) => ({ ...a, [f.country]: (a[f.country] || 0) + 1 }), {}))
  const days = [...Array(7)].map((_, i) => { const d = new Date(Date.now() - (6 - i) * 864e5).toISOString().slice(0, 10); return [d.slice(5), fans.filter((f) => f.date.startsWith(d)).length] })
  const shown = fans.filter((f) => (f.name + f.email + f.country).toLowerCase().includes(q.toLowerCase()))

  const csv = () => {
    const rows = [['Nombre', 'Correo', 'País', 'Favorito', 'Fecha'], ...fans.map((f) => [f.name, f.email, f.country, f.fav, f.date])]
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n')], { type: 'text/csv' }))
    a.download = 'fans-army.csv'; a.click()
  }
  const backupKeys = ['army-dark', 'army-fans', 'army-members', 'army-albums-v2', 'army-wall', 'army-news-v2', 'army-log', 'army-group']
  const exportBackup = () => {
    const data = Object.fromEntries(backupKeys.map((key) => [key, localStorage.getItem(key)]))
    const backup = { app: 'BTS ARMY World', version: 1, exportedAt: new Date().toISOString(), data }
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `bts-army-world-respaldo-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    note('Respaldo del sitio exportado')
  }
  const importBackup = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const backup = JSON.parse(reader.result)
        if (backup.app !== 'BTS ARMY World' || !backup.data || typeof backup.data !== 'object') throw new Error('Formato no válido')
        if (!confirm('Esto reemplazará los datos actuales del sitio en este navegador. ¿Deseas continuar?')) return
        backupKeys.forEach((key) => {
          const value = backup.data[key]
          if (typeof value === 'string') localStorage.setItem(key, value)
          else localStorage.removeItem(key)
        })
        alert('Respaldo importado correctamente. La página se actualizará.')
        window.location.reload()
      } catch {
        alert('No se pudo importar el respaldo. Comprueba que sea un JSON exportado desde BTS ARMY World.')
      } finally {
        e.target.value = ''
      }
    }
    reader.readAsText(file)
  }
  const demo = () => {
    note('Fans de demo generados')
    const names = ['Lucía Ramos', 'Camila Torres', 'Diego Vargas', 'Valeria Soto', 'Mateo Rojas', 'Sofía Paredes', 'Andrés Quispe', 'Renata Díaz']
    const ct = ['Perú', 'México', 'Chile', 'Colombia', 'Argentina', 'España']
    setFans([...names.map((n, i) => ({ id: Date.now() + i, name: n, email: `${n.split(' ')[0].toLowerCase()}${i}@demo.com`, country: ct[i % 6], fav: members[i % members.length].name, date: new Date(Date.now() - (i % 7) * 864e5).toISOString() })), ...fans])
  }
  const upd = (i, k, v) => setMembers(members.map((m, j) => (j === i ? { ...m, [k]: v } : m)))
  const updAlbum = (i, k, v) => setAlbums(albums.map((a, j) => (j === i ? { ...a, [k]: v } : a)))
  const del = (arr, set, i) => confirm('¿Eliminar este elemento?') && set(arr.filter((_, j) => j !== i))

  return (
    <div className="min-h-screen">
      <header className="border-b border-army-500/20 bg-white/70 backdrop-blur dark:bg-ink/70">
        <div className="container-x flex h-16 items-center justify-between">
          <b className="font-display text-lg">ARMY <span className="gradient-text">Admin</span> 🛠️</b>
          <div className="flex gap-2"><a href="#inicio" className="btn-ghost !py-2">Ver sitio</a>
            <button className="btn-primary !py-2" onClick={() => { sessionStorage.removeItem('army-admin'); setOk(false) }}>Salir</button></div>
        </div>
      </header>
      <div className="container-x py-8">
        <div className="mb-6 flex flex-wrap gap-2" role="tablist">
          {TABS.map((t, i) => <button key={t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className={`rounded-full px-4 py-2 text-sm font-bold ${tab === i ? 'bg-army-500 text-white' : 'border border-army-500/30'}`}>{t}</button>)}
        </div>

        {tab === 0 && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <Kpi i="💜" n={fans.length} l="Fans registrados" /><Kpi i="💬" n={wall.length} l="Mensajes en el muro" />
              <Kpi i="🎤" n={members.length} l="Integrantes" /><Kpi i="💿" n={albums.length} l="Lanzamientos" />
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="glass p-5"><h3 className="mb-3 font-display font-bold">Favorito por integrante</h3><Bars data={byFav} /></div>
              <div className="glass p-5"><h3 className="mb-3 font-display font-bold">Fans por país</h3><Donut data={byCountry} /></div>
              <div className="glass p-5"><h3 className="mb-3 font-display font-bold">Registros últimos 7 días</h3><Line data={days} /></div>
            </div>
          </div>
        )}

        {tab === 1 && (
          <div className="glass p-5">
            <div className="mb-4 flex flex-wrap gap-3">
              <input className={`${inp} flex-1`} placeholder="Buscar fan…" aria-label="Buscar fan" value={q} onChange={(e) => setQ(e.target.value)} />
              <button className="btn-ghost !py-2" onClick={csv} disabled={!fans.length}>⬇ Exportar CSV</button>
            </div>
            <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm">
              <thead><tr className="bg-army-500 text-white">{['Nombre', 'Correo', 'País', 'Favorito', 'Fecha', ''].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
              <tbody>{shown.map((f) => (
                <tr key={f.id} className="border-b border-army-500/20"><td className="p-3 font-bold">{f.name}</td><td className="p-3">{f.email}</td><td className="p-3">{f.country}</td><td className="p-3">{f.fav}</td><td className="p-3">{f.date.slice(0, 10)}</td>
                  <td className="p-3"><button aria-label="Eliminar" onClick={() => confirm('¿Eliminar fan?') && (setFans(fans.filter((x) => x.id !== f.id)), note(`Fan eliminado: ${f.name}`))}>🗑️</button></td></tr>
              ))}</tbody></table></div>
            {!shown.length && <p className="py-8 text-center text-slate-500">No hay fans registrados. Usa Ajustes → datos demo.</p>}
          </div>
        )}

        {tab === 2 && (
          <div className="glass space-y-3 p-5">
            {members.map((m, i) => (
              <div key={i} className="flex flex-wrap items-center gap-2">
                <Avatar m={m} className="h-10 w-10 shrink-0 rounded-full" text="text-sm" />
                <input className={`${inp} w-32`} aria-label="Nombre" value={m.name} onChange={(e) => upd(i, 'name', e.target.value)} />
                <input className={`${inp} flex-1`} aria-label="Rol" value={m.role} onChange={(e) => upd(i, 'role', e.target.value)} />
                <label className="btn-ghost cursor-pointer !py-2">📷 Foto<input type="file" accept="image/*" hidden onChange={(e) => pickImg(e, (d) => (upd(i, 'img', d), note(`Foto actualizada: ${m.name}`)))} /></label>
                <button className="btn-ghost !py-2" onClick={() => { const u = prompt('Pega la URL de la imagen (https://…)'); if (u) { upd(i, 'img', u.trim()); note(`URL de foto: ${m.name}`) } }}>🔗 URL</button>
                <button aria-label="Eliminar" onClick={() => del(members, setMembers, i)}>🗑️</button>
              </div>
            ))}
            <button className="btn-ghost !py-2" onClick={() => setMembers([...members, { name: 'Nuevo', role: 'Rol', hue: 200 }])}>+ Agregar integrante</button>
          </div>
        )}

        {tab === 3 && (
          <div className="glass p-5">
            <div className="mb-4 flex flex-wrap gap-2">
              <input className={`${inp} flex-1`} placeholder="Título" aria-label="Título" value={na.title} onChange={(e) => setNa({ ...na, title: e.target.value })} />
              <input className={`${inp} w-24`} type="number" aria-label="Año" value={na.year} onChange={(e) => setNa({ ...na, year: +e.target.value })} />
              <select className={inp} aria-label="Tipo" value={na.type} onChange={(e) => setNa({ ...na, type: e.target.value })}>{['Álbum', 'Mini álbum', 'Single álbum', 'Recopilatorio', 'Antología'].map((t) => <option key={t} className="text-black">{t}</option>)}</select>
              <button className="btn-primary !py-2" onClick={() => na.title.trim() && (setAlbums([...albums, { ...na, title: na.title.trim() }]), note(`Álbum agregado: ${na.title.trim()}`), setNa({ title: '', year: 2024, type: 'Álbum', cover: '' }))}>Agregar</button>
            </div>
            <p className="mb-3 text-xs text-slate-500">En cada lanzamiento puedes cargar una portada desde tu computadora. Se guardará en este navegador junto con los datos del sitio.</p>
            <ul className="max-h-[32rem] space-y-2 overflow-auto text-sm">{albums.map((a, i) => (
              <li key={`${a.title}-${i}`} className="flex flex-wrap items-center gap-3 rounded-lg bg-army-500/10 px-3 py-2">
                {a.cover ? <img src={a.cover} alt={`Portada de ${a.title}`} className="h-14 w-14 rounded-md object-cover" /> : <div className="h-14 w-14 shrink-0 rounded-md bg-gradient-to-br from-army-500 to-pink-army" aria-hidden="true" />}
                <span className="min-w-0 flex-1">{a.year} · <b>{a.title}</b> <i className="text-slate-500">({a.type})</i></span>
                <label className="btn-ghost cursor-pointer !py-2">📷 {a.cover ? 'Cambiar portada' : 'Agregar portada'}<input type="file" accept="image/*" hidden onChange={(e) => pickImg(e, (d) => { updAlbum(i, 'cover', d); note(`Portada actualizada: ${a.title}`) }, 700)} /></label>
                {a.cover && <button className="btn-ghost !py-2" onClick={() => { updAlbum(i, 'cover', ''); note(`Portada quitada: ${a.title}`) }}>Quitar</button>}
                <button aria-label={`Eliminar ${a.title}`} onClick={() => del(albums, setAlbums, i)}>🗑️</button>
              </li>
            ))}</ul>
          </div>
        )}

        {tab === 4 && (
          <div className="glass p-5">
            <div className="mb-4 grid gap-2 md:grid-cols-5">
              <input className={inp} placeholder="Título" aria-label="Título" value={nn.title} onChange={(e) => setNn({ ...nn, title: e.target.value })} />
              <select className={inp} aria-label="Etiqueta" value={nn.tag} onChange={(e) => setNn({ ...nn, tag: e.target.value })}>{['Evento', 'Comunidad', 'Aviso'].map((t) => <option key={t} className="text-black">{t}</option>)}</select>
              <input type="date" className={inp} aria-label="Fecha" value={nn.date} onChange={(e) => setNn({ ...nn, date: e.target.value })} />
              <input className={inp} placeholder="Descripción" aria-label="Descripción" value={nn.text} onChange={(e) => setNn({ ...nn, text: e.target.value })} />
              <button className="btn-primary !py-2" onClick={() => nn.title.trim() && (setNews([...news, { ...nn, id: Date.now() }]), note(`Novedad publicada: ${nn.title.trim()}`), setNn({ ...nn, title: '', text: '' }))}>Publicar</button>
            </div>
            <ul className="space-y-1 text-sm">{news.map((n, i) => (
              <li key={n.id} className="flex justify-between rounded-lg bg-army-500/10 px-3 py-2"><span><b>{n.date}</b> · {n.title} <i className="text-slate-500">({n.tag})</i></span><button aria-label="Eliminar" onClick={() => del(news, setNews, i)}>🗑️</button></li>
            ))}</ul>
          </div>
        )}

        {tab === 6 && (
          <div className="glass p-5"><ul className="space-y-2 text-sm">{log.map((l, i) => (
            <li key={i} className="flex justify-between rounded-lg bg-army-500/10 px-3 py-2"><span>{l.t}</span><i className="text-slate-500">{l.d.slice(0, 16).replace('T', ' ')}</i></li>
          ))}</ul>{!log.length && <p className="text-slate-500">Sin actividad registrada.</p>}</div>
        )}

        {tab === 5 && (
          <div className="glass p-5"><ul className="space-y-2 text-sm">{wall.map((m, i) => (
            <li key={m.id} className="flex items-start justify-between gap-3 rounded-lg bg-army-500/10 p-3"><div><b className="text-army-500">{m.name}</b><p>{m.text}</p></div><button aria-label="Eliminar" onClick={() => del(wall, setWall, i)}>🗑️</button></li>
          ))}</ul>{!wall.length && <p className="text-slate-500">Sin mensajes.</p>}</div>
        )}

        {tab === 7 && (
          <div className="glass flex flex-wrap gap-3 p-5">
            <button className="btn-primary" onClick={demo}>Generar 8 fans de demo</button>
            <button className="btn-ghost" onClick={() => confirm('¿Restaurar integrantes y discografía originales?') && (setMembers(MEMBERS), setAlbums(ALBUMS))}>Restaurar contenido</button>
            <button className="btn-ghost" onClick={() => confirm('¿Borrar TODOS los fans?') && setFans([])}>Borrar fans</button>
            <div className="w-full rounded-xl border border-army-500/20 p-4">
              <h3 className="mb-1 font-bold">Respaldo y traslado del sitio</h3>
              <p className="mb-3 text-xs text-slate-500">Exporta integrantes, fotografías, álbumes, portadas, banner, novedades y datos del sitio para compartirlos o restaurarlos en otro navegador. La contraseña de administración no se incluye.</p>
              <div className="flex flex-wrap gap-2">
                <button className="btn-primary !py-2" onClick={exportBackup}>⬇ Descargar respaldo JSON</button>
                <label className="btn-ghost cursor-pointer !py-2">⬆ Importar respaldo JSON<input type="file" accept="application/json,.json" hidden onChange={importBackup} /></label>
              </div>
            </div>
            <div className="flex w-full flex-wrap items-center gap-2">
              <label className="btn-ghost cursor-pointer !py-2">🖼️ Foto grupal (banner)<input type="file" accept="image/*" hidden onChange={(e) => pickImg(e, (d) => (setGroup(d), note('Foto grupal actualizada')), 1200)} /></label>
              <button className="btn-ghost !py-2" onClick={() => { const u = prompt('Pega la URL de la foto grupal (https://…)'); if (u) setGroup(u.trim()) }}>🔗 Foto grupal por URL</button>
              {group && <button className="btn-ghost !py-2" onClick={() => setGroup('')}>Quitar foto grupal</button>}
            </div>
            <PassChange note={note} />
          </div>
        )}
      </div>
    </div>
  )
}
