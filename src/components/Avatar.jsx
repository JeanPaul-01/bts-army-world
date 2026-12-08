export default function Avatar({ m, className = '', text = 'text-4xl' }) {
  const slug = m.name.toLowerCase().replace(/[^a-z0-9]/g, '')
  const g = `linear-gradient(135deg, hsl(${m.hue} 80% 55%), hsl(${m.hue + 50} 80% 40%))`
  return (
    <div className={`relative flex items-center justify-center overflow-hidden font-display font-bold text-white ${text} ${className}`} style={{ background: g }}>
      {m.name[0]}
      <img src={m.img || `/img/${slug}.jpg`} alt={m.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover"
        onError={(e) => { e.currentTarget.style.display = 'none' }} />
    </div>
  )
}
