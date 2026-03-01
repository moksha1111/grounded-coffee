import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Menu', 'Story', 'Origins', 'Visit']

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-cream/95 backdrop-blur-md border-b border-espresso/8 py-3'
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-[1400px] mx-auto px-8 flex items-center justify-between">

        {/* Left: nav links */}
        <div className="hidden md:flex items-center gap-10">
          {links.slice(0, 2).map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="link-line font-body text-xs font-medium tracking-[0.14em] uppercase text-fog hover:text-espresso transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Center: Logo */}
        <a href="#" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
          <span className="font-display font-bold text-[1.35rem] tracking-[0.25em] text-espresso uppercase leading-none">
            Grounded
          </span>
          <span className="font-body text-[0.55rem] tracking-[0.35em] text-caramel uppercase mt-0.5">
            Specialty Coffee
          </span>
        </a>

        {/* Right: links + CTA */}
        <div className="hidden md:flex items-center gap-10">
          {links.slice(2).map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="link-line font-body text-xs font-medium tracking-[0.14em] uppercase text-fog hover:text-espresso transition-colors"
            >
              {link}
            </a>
          ))}
          <a
            href="#visit"
            className="bg-espresso text-cream text-xs font-medium font-body tracking-widest uppercase px-5 py-2.5 hover:bg-caramel transition-colors duration-300"
          >
            Order
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden ml-auto flex flex-col gap-[5px] p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-px bg-espresso transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
          <span className={`block w-6 h-px bg-espresso transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-espresso transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-espresso/10 px-8 py-6 flex flex-col gap-5">
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="font-body text-sm tracking-widest uppercase text-espresso"
            >
              {link}
            </a>
          ))}
          <a
            href="#visit"
            onClick={() => setMenuOpen(false)}
            className="bg-espresso text-cream text-xs tracking-widest uppercase font-medium text-center py-3 mt-2"
          >
            Order Now
          </a>
        </div>
      )}
    </nav>
  )
}
