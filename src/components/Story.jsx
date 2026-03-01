import useInView from '../hooks/useInView'

export default function Story() {
  const [ref, inView] = useInView()

  return (
    <section id="story" className="relative bg-espresso overflow-hidden">
      <div className="grid md:grid-cols-[55%_1fr] min-h-screen">

        {/* LEFT — full-bleed image */}
        <div className="relative min-h-[55vw] md:min-h-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1000&auto=format&fit=crop&q=85"
            alt="Barista crafting coffee"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Dark overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-espresso/60 to-transparent" />

          {/* Section marker */}
          <div className="absolute top-10 left-10">
            <p className="font-body text-[0.65rem] tracking-[0.22em] uppercase text-cream/50">
              03 — Our Story
            </p>
          </div>
        </div>

        {/* RIGHT — editorial text panel */}
        <div
          ref={ref}
          className={`fade-up ${inView ? 'in-view' : ''} flex flex-col justify-center px-10 lg:px-14 py-20 md:py-24`}
        >
          {/* Giant quote mark */}
          <div
            className="font-display text-caramel leading-none select-none mb-4"
            style={{ fontSize: 'clamp(6rem, 12vw, 10rem)', opacity: 0.15, lineHeight: 1 }}
          >
            &ldquo;
          </div>

          <blockquote
            className="font-display italic text-cream leading-snug mb-8"
            style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}
          >
            We didn't open a coffee shop. We opened a reason to slow down.
          </blockquote>

          <div className="w-10 h-px bg-caramel mb-8" />

          <div className="space-y-4 text-cream/60 font-body text-sm leading-[1.8] max-w-sm">
            <p>
              Grounded was born in 2015 from a simple obsession: find the world's best
              coffee, understand how it grows, and serve it in a way that honors everyone
              who touched it before us.
            </p>
            <p>
              We partner directly with smallholder farms in Ethiopia, Colombia, and
              Guatemala — paying above fair-trade price, visiting our farmers twice a year,
              and sharing every harvest's story on every bag we roast.
            </p>
          </div>

          {/* Values — minimal */}
          <div className="mt-12 pt-10 border-t border-white/10 grid grid-cols-3 gap-4">
            {[
              { label: 'Direct Trade', sub: 'No middlemen' },
              { label: 'Zero Waste',   sub: 'Compostable packaging' },
              { label: 'Farmer First', sub: 'Above FT pricing' },
            ].map(v => (
              <div key={v.label}>
                <p className="font-display text-cream text-sm font-semibold mb-0.5">{v.label}</p>
                <p className="font-body text-cream/40 text-xs">{v.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
