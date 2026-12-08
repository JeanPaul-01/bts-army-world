import { NAV } from '../data'

export default function Footer() {
  return (
    <>
      <section className="container-x py-10">
        <div className="reveal rounded-3xl bg-gradient-to-r from-army-600 to-pink-army p-10 text-center text-white">
          <h2 className="font-display text-3xl font-bold">¿Lista para ser parte de la comunidad? 💜</h2>
          <p className="mx-auto mt-3 max-w-lg opacity-90">Haz el quiz, deja tu mensaje y comparte tu amor por la música.</p>
          <a href="#comunidad" className="mt-6 inline-flex rounded-full bg-white px-7 py-3 text-sm font-bold text-army-700 transition hover:scale-105">Ir a la comunidad</a>
        </div>
      </section>
      <footer className="border-t border-army-500/20 py-10 text-center text-sm text-slate-500">
        <div className="container-x">
          <p className="font-display text-lg font-bold text-slate-800 dark:text-white">BTS ARMY World</p>
          <ul className="my-4 flex flex-wrap justify-center gap-5">
            {NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} className="hover:text-army-500">{n.label}</a></li>)}
          </ul>
          <p>Proyecto académico sin fines de lucro. BTS y sus marcas pertenecen a sus respectivos titulares.</p>
          <p className="mt-1"><a href="#/admin" className="text-army-500">Panel admin</a> · Hecho con React + Vite + Tailwind CSS · {new Date().getFullYear()}</p>
        </div>
      </footer>
    </>
  )
}
