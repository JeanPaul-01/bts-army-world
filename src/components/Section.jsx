export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="scroll-mt-20 py-20">
      <div className="container-x">
        <div className="reveal mb-10 max-w-2xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-[.25em] text-army-500">{eyebrow}</p>
          <h2 className="font-display text-3xl font-bold md:text-4xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  )
}
