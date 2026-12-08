import { useState } from 'react'
import Section from './Section'
import { RF, RNF, SITEMAP, PALETTE } from '../data'

const TABS = ['1 · Proyecto', '2 · Requisitos', '3 · Sitemap', '4 · Estilos', '5 · Home']

const Table = ({ title, rows }) => (
  <div className="mb-6 overflow-x-auto">
    <h4 className="mb-2 font-display font-bold">{title}</h4>
    <table className="w-full min-w-[520px] text-left text-sm">
      <thead><tr className="bg-army-500 text-white"><th className="p-3">Código</th><th className="p-3">Descripción</th><th className="p-3">Prioridad</th></tr></thead>
      <tbody>{rows.map((r) => (
        <tr key={r[0]} className="border-b border-army-500/20"><td className="p-3 font-bold text-army-500">{r[0]}</td><td className="p-3">{r[1]}</td><td className="p-3">{r[2]}</td></tr>
      ))}</tbody>
    </table>
  </div>
)

export default function Docs() {
  const [t, setT] = useState(0)
  return (
    <Section id="documentacion" eyebrow="Avance N°1" title="Documentación del proyecto">
      <div className="reveal mb-6 flex flex-wrap gap-2" role="tablist">
        {TABS.map((x, i) => (
          <button key={x} role="tab" aria-selected={t === i} onClick={() => setT(i)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${t === i ? 'bg-army-500 text-white' : 'border border-army-500/30 hover:bg-army-500/10'}`}>{x}</button>
        ))}
      </div>
      <div className="glass p-6">
        {t === 0 && (
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-bold">BTS ARMY World</h3>
            <p><b>Descripción:</b> sitio web comunitario e informativo para fans de BTS (ARMYs) que reúne perfiles, discografía y espacios de interacción en una experiencia moderna y accesible. <b>Público:</b> fans jóvenes y adultos hispanohablantes. <b>Necesidad:</b> un lugar único, ordenado y participativo para informarse y convivir.</p>
            <p><b>Objetivo general:</b> desarrollar una web responsive con React y Tailwind CSS que centralice información de BTS y fomente la interacción de la comunidad ARMY.</p>
            <ol className="list-decimal space-y-1 pl-6">
              <li>Presentar a los siete integrantes y la discografía con búsqueda y filtros.</li>
              <li>Ofrecer interacción mediante quiz, cuenta regresiva y muro de mensajes.</li>
              <li>Garantizar accesibilidad, rendimiento y consistencia visual con una guía de estilos.</li>
            </ol>
          </div>
        )}
        {t === 1 && <><Table title="Requisitos funcionales" rows={RF} /><Table title="Requisitos no funcionales" rows={RNF} /></>}
        {t === 2 && (
          <div>
            <h4 className="mb-4 font-display font-bold">Menú principal y estructura jerárquica</h4>
            <div className="grid gap-4 md:grid-cols-4 lg:grid-cols-4">
              {SITEMAP.map(([p, kids]) => (
                <div key={p}>
                  <div className="rounded-xl bg-gradient-to-r from-army-500 to-pink-army p-3 text-center text-sm font-bold text-white">{p}</div>
                  <ul className="ml-3 mt-2 space-y-1 border-l-2 border-army-500/40 pl-3 text-sm">{kids.map((k) => <li key={k}>{k}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        )}
        {t === 3 && (
          <div className="space-y-6">
            <div>
              <h4 className="mb-3 font-display font-bold">Paleta de colores</h4>
              <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
                {PALETTE.map(([n, c]) => (
                  <div key={c} className="overflow-hidden rounded-xl border border-army-500/20">
                    <div className="h-16" style={{ background: c }} />
                    <div className="p-2 text-xs"><b>{n}</b><br />{c}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div><h4 className="mb-2 font-display font-bold">Tipografías</h4>
                <p className="font-display text-2xl font-bold">Space Grotesk — títulos</p>
                <p>Plus Jakarta Sans — texto y interfaz</p></div>
              <div><h4 className="mb-2 font-display font-bold">Botones</h4>
                <div className="flex gap-3"><span className="btn-primary">Primario</span><span className="btn-ghost">Secundario</span></div></div>
            </div>
            <p><b>Iconografía e imágenes:</b> emojis e iconos simples, degradados violeta–rosa como sustituto de fotografías, bordes redondeados y efecto glass. <b>Componentes:</b> Navbar, Hero, Card, Modal, Section, Button, Table, Footer. <b>Consistencia:</b> tokens en <code>tailwind.config.js</code> y clases reutilizables en <code>index.css</code>. El moodboard y la guía se presentan en Figma (Web y móvil).</p>
          </div>
        )}
        {t === 4 && (
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="mb-3 font-display font-bold">Estructura del Home</h4>
              <ol className="list-decimal space-y-1 pl-6">
                <li><b>Header:</b> logo, menú responsive y selector de tema</li>
                <li><b>Hero:</b> título, CTAs y cuenta regresiva</li>
                <li><b>Contenido principal:</b> miembros, discografía y comunidad</li>
                <li><b>CTA:</b> invitación a unirse a la comunidad</li>
                <li><b>Footer:</b> enlaces y créditos</li>
              </ol>
            </div>
            <div>
              <h4 className="mb-3 font-display font-bold">Implementación</h4>
              <ul className="list-disc space-y-1 pl-6">
                <li>Proyecto con React + Vite + Tailwind CSS</li>
                <li>Menú funcional y responsive (hamburguesa en móvil)</li>
                <li>Componentes reutilizables: Header/Navbar, Hero, Footer, Section</li>
                <li>Wireframe del Home en Figma (adjuntar al informe)</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </Section>
  )
}
