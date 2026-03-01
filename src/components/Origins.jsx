import useInView from '../hooks/useInView'

const origins = [
  {
    number: '01',
    country: 'Ethiopia',
    region: 'Yirgacheffe',
    image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=900&auto=format&fit=crop&q=85',
    altitude: '1,800–2,200m',
    process: 'Natural',
    notes: ['Blueberry', 'Jasmine', 'Dark Chocolate'],
    desc: "The birthplace of coffee. Our Ethiopian lot comes from a women-led cooperative washing station in the highlands of Yirgacheffe — where the air is thin and the cherries ripen slowly.",
    reverse: false,
  },
  {
    number: '02',
    country: 'Colombia',
    region: 'Huila',
    image: 'https://images.unsplash.com/photo-1530968464165-7a1861cbaf9f?w=900&auto=format&fit=crop&q=85',
    altitude: '1,600–1,950m',
    process: 'Washed',
    notes: ['Red Apple', 'Caramel', 'Hazelnut'],
    desc: "Huila's volcanic soils and cool Andean nights create a coffee with crisp acidity and a silky caramel sweetness that lingers on the palate long after the cup is empty.",
    reverse: true,
  },
  {
    number: '03',
    country: 'Guatemala',
    region: 'Antigua',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&auto=format&fit=crop&q=85',
    altitude: '1,500–1,700m',
    process: 'Honey',
    notes: ['Brown Sugar', 'Stone Fruit', 'Walnut'],
    desc: "Grown in the shadow of three volcanoes, this Antigua lot is honey-processed to amplify body and sweetness — a coffee that tastes like the earth it came from.",
    reverse: false,
  },
]

function OriginRow({ origin }) {
  const [ref, inView] = useInView()

  return (
    <div
      ref={ref}
      className={`fade-up ${inView ? 'in-view' : ''} grid md:grid-cols-2 border-t border-espresso/10`}
      style={{ minHeight: '480px' }}
    >
      {/* Image side */}
      <div className={`relative overflow-hidden min-h-[300px] md:min-h-0 ${origin.reverse ? 'md:order-2' : ''}`}>
        <img
          src={origin.image}
          alt={origin.country}
          className="absolute inset-0 w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
        />
        {/* Process badge */}
        <div className="absolute top-8 left-8">
          <span className="bg-cream/90 backdrop-blur-sm text-espresso font-body text-xs font-medium tracking-widest uppercase px-4 py-2">
            {origin.process} Process
          </span>
        </div>
      </div>

      {/* Text side */}
      <div className={`flex flex-col justify-center px-10 lg:px-16 py-16 bg-cream ${origin.reverse ? 'md:order-1' : ''}`}>
        <div className="flex items-baseline gap-4 mb-6">
          <span
            className="font-display font-bold text-espresso/8 leading-none select-none"
            style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}
          >
            {origin.number}
          </span>
          <div className="h-px flex-1 bg-espresso/10" />
        </div>

        <p className="eyebrow mb-2">{origin.region} · {origin.altitude}</p>

        <h3
          className="font-display font-bold text-espresso leading-tight mb-5"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          {origin.country}
        </h3>

        <p className="font-body text-fog text-sm leading-[1.85] max-w-sm mb-8">
          {origin.desc}
        </p>

        {/* Tasting notes */}
        <div>
          <p className="eyebrow mb-3">Tasting Notes</p>
          <div className="flex flex-wrap gap-2">
            {origin.notes.map(note => (
              <span
                key={note}
                className="border border-espresso/15 text-espresso font-body text-xs px-4 py-1.5 tracking-wide"
              >
                {note}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Origins() {
  const [ref, inView] = useInView()

  return (
    <section id="origins" className="bg-cream">
      {/* Section header */}
      <div
        ref={ref}
        className={`fade-up ${inView ? 'in-view' : ''} max-w-[1400px] mx-auto px-8 pt-24 pb-16`}
      >
        <p className="section-num mb-5">04 — From the Source</p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2
            className="font-display text-espresso leading-tight"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
          >
            Our Origins
          </h2>
          <p className="font-body text-fog text-sm leading-relaxed max-w-xs md:text-right">
            We travel to origin twice a year. Every relationship — built over years —
            is the foundation of everything in your cup.
          </p>
        </div>
      </div>

      {/* Origin rows — full width */}
      <div className="border-b border-espresso/10">
        {origins.map(o => (
          <OriginRow key={o.country} origin={o} />
        ))}
      </div>
    </section>
  )
}
