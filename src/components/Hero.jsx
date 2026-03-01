import useInView from '../hooks/useInView'

export default function Hero() {
  const [ref, inView] = useInView()

  return (
    <section className="relative h-screen min-h-[680px] bg-cream overflow-hidden flex flex-col">

      {/* Massive watermark text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-display font-bold text-espresso whitespace-nowrap leading-none"
          style={{ fontSize: 'clamp(120px, 22vw, 320px)', opacity: 0.03, letterSpacing: '-0.02em' }}
        >
          GROUNDED
        </span>
      </div>

      {/* Main grid — no padding on right so image bleeds to edge */}
      <div className="flex-1 grid md:grid-cols-[1fr_42%] h-full">

        {/* LEFT PANEL */}
        <div
          ref={ref}
          className={`fade-up ${inView ? 'in-view' : ''} relative flex flex-col justify-between px-8 lg:px-16 pt-36 pb-0 z-10`}
        >
          {/* Top content */}
          <div>
            <p className="section-num mb-8">Specialty Coffee · Est. 2015</p>

            <h1
              className="font-display text-espresso leading-[0.88] tracking-tight mb-8"
              style={{ fontSize: 'clamp(3.2rem, 7.5vw, 6.5rem)' }}
            >
              Every<br />
              Cup Has<br />
              <em className="italic text-caramel">a Story.</em>
            </h1>

            <p className="font-body text-fog text-base leading-relaxed max-w-sm mb-10">
              Sourced from small farms, roasted with intention,
              brewed with care. Your cup starts at origin.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#menu"
                className="bg-espresso text-cream font-body text-xs font-medium tracking-[0.14em] uppercase px-7 py-3.5 hover:bg-caramel transition-colors duration-300"
              >
                Explore Menu
              </a>
              <a
                href="#story"
                className="border border-espresso/20 text-espresso font-body text-xs font-medium tracking-[0.14em] uppercase px-7 py-3.5 hover:border-caramel hover:text-caramel transition-colors duration-300"
              >
                Our Story
              </a>
            </div>
          </div>

          {/* Bottom stats bar */}
          <div className="flex gap-0 mt-auto border-t border-espresso/10">
            {[
              { val: '12+', label: 'Origins' },
              { val: '8',   label: 'Years Roasting' },
              { val: '3',   label: 'Locations' },
            ].map((s, i) => (
              <div
                key={s.label}
                className={`flex-1 py-8 ${i > 0 ? 'border-l border-espresso/10 pl-8' : 'pr-8'}`}
              >
                <p className="font-display text-4xl font-bold text-espresso leading-none mb-1">
                  {s.val}
                </p>
                <p className="eyebrow">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL — full bleed image, no rounded corners */}
        <div className="hidden md:block relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&auto=format&fit=crop&q=90"
            alt="Grounded coffee shop"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Subtle dark gradient at left edge for blend */}
          <div className="absolute inset-0 bg-gradient-to-r from-cream/30 via-transparent to-transparent pointer-events-none" />

          {/* Origin badge */}
          <div className="absolute bottom-10 left-[-1px] bg-cream px-5 py-4">
            <p className="eyebrow mb-1">Currently Featuring</p>
            <p className="font-display font-semibold text-espresso text-base leading-tight">
              Ethiopia<br />
              <span className="text-caramel text-sm font-normal italic">Yirgacheffe Natural</span>
            </p>
          </div>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 z-10">
        <span className="eyebrow" style={{ opacity: 0.5 }}>Scroll</span>
        <div className="w-px h-10 bg-espresso/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full bg-caramel animate-[scroll-line_2s_ease-in-out_infinite]" style={{ height: '40%', animation: 'scrollLine 2s ease-in-out infinite' }} />
        </div>
      </div>
    </section>
  )
}
