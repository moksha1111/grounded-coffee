import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  return (
    <footer className="bg-espresso">
      {/* Large quote band */}
      <div className="border-b border-white/8 py-16 overflow-hidden relative">
        <div
          className="font-display italic text-cream/10 whitespace-nowrap select-none"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '-0.01em' }}
        >
          &nbsp;From the farm to your cup · Direct trade · Roasted with intention · Served with care · From the farm to your cup · Direct trade ·
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 py-16">
        <div className="grid md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-16">

          {/* Brand + Newsletter */}
          <div>
            <div className="mb-2">
              <p className="font-display font-bold text-cream text-xl tracking-[0.2em] uppercase leading-none">Grounded</p>
              <p className="font-body text-[0.6rem] tracking-[0.3em] text-caramel uppercase mt-1">Specialty Coffee</p>
            </div>
            <p className="font-body text-cream/40 text-sm leading-relaxed mt-5 mb-8 max-w-xs">
              Specialty coffee roasted with intention. Direct trade with farms we visit, respect, and grow with.
            </p>

            {joined ? (
              <p className="font-display italic text-caramel text-sm">You're on the list.</p>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setJoined(true) }} className="border border-white/15">
                <div className="flex">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 bg-transparent text-cream placeholder:text-cream/25 font-body text-xs px-4 py-3 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-caramel text-cream font-body text-xs font-medium tracking-widest uppercase px-4 py-3 hover:bg-latte transition-colors"
                  >
                    Join
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Nav */}
          {[
            {
              title: 'Explore',
              links: ['Menu', 'Our Story', 'Origins', 'The Process', 'Gallery'],
            },
            {
              title: 'Visit',
              links: ['Flagship', 'East Side', 'NW District', 'Private Events', 'Wholesale'],
            },
            {
              title: 'Follow',
              links: ['Instagram', 'Twitter', 'Pinterest', 'TikTok'],
            },
          ].map(col => (
            <div key={col.title}>
              <p className="eyebrow mb-5" style={{ color: 'rgba(255,255,255,0.35)' }}>{col.title}</p>
              <ul className="space-y-3">
                {col.links.map(l => (
                  <li key={l}>
                    <a href="#" className="font-body text-cream/45 text-sm hover:text-caramel transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-cream/25 text-xs tracking-wide">
            © {new Date().getFullYear()} Grounded Coffee Co. · Portland, OR
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Accessibility'].map(l => (
              <a key={l} href="#" className="font-body text-cream/25 text-xs hover:text-caramel transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
