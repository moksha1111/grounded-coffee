import useInView from '../hooks/useInView'

const reviews = [
  {
    name: 'Amara J.',
    title: 'Coffee Enthusiast',
    text: 'I\'ve been to third-wave coffee shops across the world. Grounded is the only one that made me call my mom to describe the cup I just had. The Ethiopia V60 is transcendent.',
    origin: 'Ethiopia V60',
  },
  {
    name: 'Marcus T.',
    title: 'Architect',
    text: 'The space, the craft, the people — everything feels intentional without being pretentious. The cortado is my daily ritual. I can\'t imagine starting a project without one.',
    origin: 'Cortado',
  },
  {
    name: 'Priya N.',
    title: 'Food Writer',
    text: 'As someone who writes about food for a living, I\'m hard to impress. But Grounded\'s seasonal menu challenges me every month. The honey lavender latte is pure poetry.',
    origin: 'Seasonal Menu',
  },
]

function ReviewCard({ review, delay }) {
  const [ref, inView] = useInView()
  return (
    <div
      ref={ref}
      className={`fade-up ${inView ? 'in-view' : ''} relative`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Top: large italic open-quote */}
      <div
        className="font-display italic text-caramel select-none leading-none mb-4"
        style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', opacity: 0.4 }}
      >
        &ldquo;
      </div>

      <p className="font-display italic text-espresso text-lg leading-snug mb-6">
        "{review.text}"
      </p>

      {/* Divider */}
      <div className="h-px bg-espresso/10 mb-5" />

      {/* Attribution */}
      <div className="flex items-center justify-between">
        <div>
          <p className="font-display font-semibold text-espresso text-sm">{review.name}</p>
          <p className="eyebrow mt-0.5">{review.title}</p>
        </div>
        <span className="border border-caramel/30 text-caramel font-body text-xs px-3 py-1.5 tracking-wide">
          {review.origin}
        </span>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const [ref, inView] = useInView()

  return (
    <section className="bg-cream py-28">
      <div className="max-w-[1400px] mx-auto px-8">

        {/* Header */}
        <div
          ref={ref}
          className={`fade-up ${inView ? 'in-view' : ''} mb-16`}
        >
          <p className="section-num mb-4">07 — Guest Words</p>
          <h2
            className="font-display text-espresso leading-tight"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
          >
            What People Say
          </h2>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-3 gap-12 md:gap-16 md:divide-x divide-espresso/10">
          {reviews.map((review, i) => (
            <div key={review.name} className={i > 0 ? 'md:pl-16' : ''}>
              <ReviewCard review={review} delay={i * 120} />
            </div>
          ))}
        </div>

        {/* Pull-stat */}
        <div className="mt-20 pt-14 border-t border-espresso/10 flex flex-col md:flex-row items-center gap-8 md:gap-16">
          {[
            { val: '4.9', label: 'Average Rating', sub: 'Based on 2,400+ reviews' },
            { val: '94%', label: 'Return Visitors', sub: 'Come back within 2 weeks' },
            { val: '#1',  label: 'Portland Coffee', sub: 'Willamette Week 2024' },
          ].map(s => (
            <div key={s.label} className="text-center md:text-left">
              <p className="font-display text-5xl font-bold text-caramel leading-none mb-1">{s.val}</p>
              <p className="font-display font-semibold text-espresso text-sm mb-0.5">{s.label}</p>
              <p className="eyebrow">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
