import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Members from './components/Members'
import Discography from './components/Discography'
import Community from './components/Community'
import Docs from './components/Docs'
import News from './components/News'
import { Spotlight } from './components/Fx'
import Register from './components/Register'
import Admin from './components/Admin'
import { ALBUMS } from './data'
import Footer from './components/Footer'
import { NAV } from './data'
import { useActiveSection, useLocal, useReveal, useHash } from './hooks'

const IDS = NAV.map((n) => n.id)

export default function App() {
  const [dark, setDark] = useLocal('army-dark', true)
  const [progress, setProgress] = useState(0)
  const active = useActiveSection(IDS)
  useReveal()
  const hash = useHash()

  useEffect(() => { document.documentElement.classList.toggle('dark', dark) }, [dark])
  useEffect(() => {
    const f = () => setProgress((window.scrollY / (document.body.scrollHeight - innerHeight)) * 100)
    window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f)
  }, [])

  if (hash.startsWith('#/admin')) return <Admin />
  return (
    <>
      <div className="fixed left-0 top-0 z-50 h-1 bg-gradient-to-r from-army-500 to-pink-army" style={{ width: `${progress}%` }} />
      <Spotlight />
      <Navbar active={active} dark={dark} toggle={() => setDark(!dark)} />
      <main>
        <Hero />
        <div className="overflow-hidden border-y border-army-500/20 py-4"><div className="marquee gap-10 whitespace-nowrap font-display text-lg text-army-500">{[...ALBUMS, ...ALBUMS].map((a, i) => <span key={i}>💜 {a.title}</span>)}</div></div>
        <Members /><Discography /><News /><Community /><Register /><Docs />
      </main>
      <Footer />
      {progress > 15 && (
        <button onClick={() => scrollTo({ top: 0 })} aria-label="Volver arriba" className="fixed bottom-5 right-5 z-40 h-12 w-12 rounded-full bg-army-500 text-white shadow-lg">↑</button>
      )}
    </>
  )
}
