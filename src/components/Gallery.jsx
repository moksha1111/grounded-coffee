import useInView from '../hooks/useInView'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&auto=format&fit=crop&q=85',
    alt: 'Coffee shop interior',
    label: 'The Flagship',
    span: 'col-span-2 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&auto=format&fit=crop&q=85',
    alt: 'Latte art',
    label: 'The Craft',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=600&auto=format&fit=crop&q=85',
    alt: 'Coffee beans',
    label: 'The Origin',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=700&auto=format&fit=crop&q=85',
    alt: 'Pour over',
    label: 'The Ritual',
    span: 'col-span-1 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=85',
    alt: 'Espresso shot',
    label: 'The Moment',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=600&auto=format&fit=crop&q=85',
    alt: 'Coffee cup',
    label: 'The Cup',
    span: 'col-span-1 row-span-1',
  },
]

export default function Gallery() {
  const [ref, inView] = useInView()

  return (
    <section className="bg-oat py-28">
      <div className="max-w-[1400px] mx-auto px-8">

        {/* Header */}
        <div
          ref={ref}
          className={`fade-up ${inView ? 'in-view' : ''} flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10`}
        >
          <div>
            <p className="section-num mb-4">06 — Visual Journal</p>
            <h2
              className="font-display text-espresso leading-tight"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
            >
              From the Café
            </h2>
          </div>
          <p className="eyebrow">
            Portland, OR · Three Locations
          </p>
        </div>

        {/* Masonry grid */}
        <div
          className="grid gap-2"
          style={{
            gridTemplateColumns: 'repeat(4, 1fr)',
            gridTemplateRows: 'repeat(3, 200px)',
          }}
        >
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`${photo.span} relative overflow-hidden group cursor-pointer`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/50 transition-colors duration-400 flex items-end p-5">
                <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="font-display italic text-cream text-lg leading-tight">{photo.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
