import { useState } from 'react'
import { NAV } from '../data'

export default function Navbar({ active, dark, toggle }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-army-500/20 bg-white/70 backdrop-blur-lg dark:bg-ink/70">
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Principal">
        <a href="#inicio" className="font-display text-lg font-bold">
          BTS <span className="gradient-text">ARMY World</span> 💜
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={active === n.id ? 'page' : undefined}
                className={`rounded-full px-3 py-2 text-sm font-medium transition ${active === n.id ? 'bg-army-500 text-white' : 'hover:bg-army-500/10'}`}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={toggle} aria-label="Cambiar tema" className="rounded-full border border-army-500/30 px-3 py-2 text-sm">
            {dark ? '☀️' : '🌙'}
          </button>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Abrir menú" className="rounded-full border border-army-500/30 px-3 py-2 md:hidden">
            {open ? '✕' : '☰'}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="container-x flex flex-col gap-1 pb-4 md:hidden">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 font-medium ${active === n.id ? 'bg-army-500 text-white' : 'hover:bg-army-500/10'}`}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
