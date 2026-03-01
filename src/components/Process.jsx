import useInView from '../hooks/useInView'

const steps = [
  {
    number: '01',
    title: 'Source',
    desc: 'We visit farms, cup dozens of samples, and select only lots that score 85+ on the Q-grader scale.',
  },
  {
    number: '02',
    title: 'Roast',
    desc: 'Our roastmaster develops custom profiles for each lot — light enough to preserve origin character.',
  },
  {
    number: '03',
    title: 'Grind',
    desc: 'Dialed to your brew method. We grind to order, never in advance, to protect volatile aromatics.',
  },
  {
    number: '04',
    title: 'Brew',
    desc: 'Water at 93°C, optimal contact time, precision ratios. Your barista is the final quality checkpoint.',
  },
]

function Step({ step, index }) {
  const [ref, inView] = useInView()
  return (
    <div
      ref={ref}
      className={`fade-up ${inView ? 'in-view' : ''} relative border-l border-white/10 pl-8 py-8 group hover:border-caramel/50 transition-colors duration-300`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Large ghost number */}
      <span
        className="absolute -top-4 left-6 font-display font-bold text-white leading-none select-none pointer-events-none"
        style={{ fontSize: 'clamp(4rem, 8vw, 7rem)', opacity: 0.04 }}
      >
        {step.number}
      </span>

      <p className="font-body text-caramel text-xs tracking-[0.2em] uppercase mb-5">
        Step {step.number}
      </p>
      <h3
        className="font-display text-cream font-bold leading-tight mb-4"
        style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
      >
        {step.title}
      </h3>
      <p className="font-body text-cream/45 text-sm leading-[1.8]">
        {step.desc}
      </p>
    </div>
  )
}

export default function Process() {
  const [ref, inView] = useInView()

  return (
    <section className="bg-espresso py-28 overflow-hidden relative">
      {/* Giant ghost word */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-display font-bold text-white whitespace-nowrap"
          style={{ fontSize: 'clamp(8rem, 18vw, 20rem)', opacity: 0.025, letterSpacing: '-0.02em' }}
        >
          PROCESS
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        {/* Header */}
        <div
          ref={ref}
          className={`fade-up ${inView ? 'in-view' : ''} flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20`}
        >
          <div>
            <p className="section-num mb-5" style={{ color: '#C4622D' }}>
              <span className="text-caramel">05 — How We Do It</span>
              <span className="block w-10 h-px bg-caramel mt-2" />
            </p>
            <h2
              className="font-display text-cream leading-tight"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
            >
              The Process
            </h2>
          </div>
          <p className="font-body text-cream/40 text-sm leading-relaxed max-w-xs md:text-right">
            From seed to cup, every step is deliberate.<br />
            No shortcuts. No compromises.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0">
          {steps.map((step, i) => (
            <Step key={step.title} step={step} index={i} />
          ))}
        </div>

        {/* Bottom image strip */}
        <div className="mt-20 grid grid-cols-3 gap-3 h-44">
          {[
            'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=600&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80',
          ].map((src, i) => (
            <div key={i} className="overflow-hidden">
              <img src={src} alt="" className="w-full h-full object-cover opacity-40 hover:opacity-60 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
