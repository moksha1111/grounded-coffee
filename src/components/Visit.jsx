import { useState } from 'react'
import useInView from '../hooks/useInView'

const hours = [
  { day: 'Monday – Friday', time: '6:30 am – 8:00 pm' },
  { day: 'Saturday',        time: '7:00 am – 9:00 pm' },
  { day: 'Sunday',          time: '8:00 am – 6:00 pm' },
]

const locations = [
  { name: 'Flagship',    addr: '24 Roast & Bean Lane', city: 'Portland, OR 97201' },
  { name: 'East Side',   addr: '88 Morning Glory St',  city: 'Portland, OR 97214' },
  { name: 'NW District', addr: '115 Hearthstone Ave',  city: 'Portland, OR 97210' },
]

export default function Visit() {
  const [ref, inView] = useInView()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  return (
    <section id="visit" className="bg-oat">
      {/* Top band */}
      <div className="bg-espresso py-14">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-8 md:divide-x divide-white/10">
            {locations.map((loc, i) => (
              <div key={loc.name} className={i > 0 ? 'md:pl-8' : ''}>
                <p className="eyebrow mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>{loc.name}</p>
                <p className="font-display text-cream text-lg font-semibold leading-snug">{loc.addr}</p>
                <p className="font-body text-cream/50 text-sm mt-0.5">{loc.city}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-[1400px] mx-auto px-8 py-24">

        {/* Header */}
        <div
          ref={ref}
          className={`fade-up ${inView ? 'in-view' : ''} mb-16`}
        >
          <p className="section-num mb-4">08 — Come In</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              className="font-display text-espresso leading-tight"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
            >
              Visit Us
            </h2>
            <p className="font-body text-fog text-sm italic font-display max-w-xs md:text-right">
              "Pull up a stool. Stay a while.<br />We saved you a seat."
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">

          {/* Hours */}
          <div>
            <p className="eyebrow mb-6">Opening Hours</p>
            <div className="space-y-0">
              {hours.map(h => (
                <div key={h.day} className="flex justify-between items-baseline py-5 border-b border-espresso/10">
                  <span className="font-body text-fog text-sm">{h.day}</span>
                  <span className="font-display font-semibold text-espresso">{h.time}</span>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="mt-8 bg-espresso/5 border border-espresso/10 h-48 flex items-center justify-center">
              <p className="eyebrow">Portland, OR</p>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <p className="eyebrow mb-6">Send a Message</p>

            {sent ? (
              <div className="py-20 border border-espresso/10 flex flex-col items-center justify-center gap-3">
                <p className="font-display italic text-caramel text-2xl">Message received.</p>
                <p className="eyebrow">We'll reply faster than a shot pulls.</p>
              </div>
            ) : (
              <form
                onSubmit={e => { e.preventDefault(); setSent(true) }}
                className="space-y-0 border border-espresso/10"
              >
                {[
                  { id: 'name',    label: 'Name',    type: 'text',  placeholder: 'Your name' },
                  { id: 'email',   label: 'Email',   type: 'email', placeholder: 'you@example.com' },
                ].map(f => (
                  <div key={f.id} className="border-b border-espresso/10">
                    <label className="eyebrow block px-5 pt-4 mb-1">{f.label}</label>
                    <input
                      type={f.type}
                      required
                      value={form[f.id]}
                      onChange={e => setForm({ ...form, [f.id]: e.target.value })}
                      placeholder={f.placeholder}
                      className="w-full bg-transparent text-espresso font-body text-sm px-5 pb-4 placeholder:text-fog/40 focus:outline-none"
                    />
                  </div>
                ))}
                <div className="border-b border-espresso/10">
                  <label className="eyebrow block px-5 pt-4 mb-1">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Wholesale, events, or just to say hi..."
                    className="w-full bg-transparent text-espresso font-body text-sm px-5 pb-4 placeholder:text-fog/40 focus:outline-none resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-espresso text-cream font-body text-xs font-medium tracking-[0.16em] uppercase py-4 hover:bg-caramel transition-colors duration-300"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
