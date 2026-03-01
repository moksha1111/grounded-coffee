import { useState } from 'react'
import useInView from '../hooks/useInView'

const tabs = {
  Espresso: [
    { name: 'Grounded Espresso',  desc: 'Double shot · velvety crema · dark chocolate & dried cherry', price: '$3.50' },
    { name: 'Cortado',             desc: 'Equal parts espresso and steamed milk · balanced and bold',    price: '$4.25' },
    { name: 'Flat White',          desc: 'Ristretto shots with microfoamed whole milk',                   price: '$4.75' },
    { name: 'Macchiato',           desc: 'Espresso "stained" with a dollop of silky foam',                price: '$3.75' },
    { name: 'Americano',           desc: 'Espresso pulled long over hot water · smooth finish',           price: '$3.25' },
    { name: 'Cappuccino',          desc: 'Triple layers — espresso, steamed milk, thick foam',            price: '$4.50' },
  ],
  'Pour Over': [
    { name: 'V60 Single Origin',   desc: 'Clean, bright · highlights the bean\'s natural terroir',        price: '$6.00' },
    { name: 'Chemex Carafe',       desc: 'Full carafe for two · paper-filtered clarity and sweetness',    price: '$10.00' },
    { name: 'Aeropress',           desc: 'Concentrated, smooth, versatile — served over ice or hot',      price: '$5.50' },
    { name: 'Kalita Wave',         desc: 'Even extraction · approachable body · caramel sweetness',       price: '$5.75' },
    { name: 'Cold Drip Tower',     desc: '12-hour slow-dripped · silky and sweet without bitterness',     price: '$6.50' },
    { name: 'Siphon Brew',         desc: 'Theatre and taste — vacuum brewed tableside on weekends',       price: '$8.00' },
  ],
  Seasonal: [
    { name: 'Honey Lavender Latte',       desc: 'House lavender syrup · wildflower honey · oat milk',     price: '$6.25' },
    { name: 'Cardamom Rose Fog',          desc: 'Earl grey · steamed milk · cardamom · edible rose petals', price: '$5.75' },
    { name: 'Caramel Spiced Cold Brew',   desc: '24hr cold brew · housemade caramel · smoked cinnamon',   price: '$6.00' },
    { name: 'Orange Blossom Espresso',    desc: 'Double shot · orange blossom water · frothy oat top',    price: '$5.50' },
    { name: 'Tahini Mocha',               desc: 'Rich cacao · tahini swirl · steamed whole milk',          price: '$6.50' },
    { name: 'Turmeric Cortado',           desc: 'Golden milk cortado · black pepper · ginger finish',      price: '$5.25' },
  ],
}

export default function Menu() {
  const [active, setActive] = useState('Espresso')
  const [ref, inView] = useInView()

  return (
    <section id="menu" className="bg-cream py-28">
      <div className="max-w-[1400px] mx-auto px-8">

        {/* Header row */}
        <div
          ref={ref}
          className={`fade-up ${inView ? 'in-view' : ''} flex flex-col md:flex-row md:items-end justify-between gap-6 mb-0`}
        >
          <div>
            <p className="section-num mb-4">02 — What We Brew</p>
            <h2
              className="font-display text-espresso leading-tight"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
            >
              The Menu
            </h2>
          </div>

          {/* Tab selectors — underline style */}
          <div className="flex gap-0 border-b border-espresso/10 mb-0 self-end">
            {Object.keys(tabs).map(tab => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`font-body text-sm font-medium tracking-wide px-6 pb-3 transition-all border-b-2 -mb-px ${
                  active === tab
                    ? 'border-caramel text-espresso'
                    : 'border-transparent text-fog hover:text-espresso'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Full-width rule */}
        <div className="h-px bg-espresso/10 mb-0" />

        {/* Menu items — editorial list */}
        <div>
          {tabs[active].map((item, i) => (
            <div
              key={item.name}
              className="group flex items-baseline justify-between gap-6 py-6 border-b border-espresso/8 hover:bg-oat/40 -mx-4 px-4 transition-colors duration-200"
            >
              {/* Left: number + name + desc */}
              <div className="flex items-baseline gap-5 min-w-0">
                <span className="font-body text-xs text-fog/50 tabular-nums w-5 flex-shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <span className="font-display font-semibold text-espresso text-lg group-hover:text-caramel transition-colors">
                    {item.name}
                  </span>
                  <span className="hidden sm:inline font-body text-fog text-sm ml-4 italic">
                    {item.desc}
                  </span>
                  <p className="sm:hidden font-body text-fog text-sm mt-1 italic">
                    {item.desc}
                  </p>
                </div>
              </div>
              {/* Right: price */}
              <span className="font-display font-semibold text-caramel text-lg flex-shrink-0">
                {item.price}
              </span>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="font-body text-fog/60 text-xs italic mt-6">
          Oat, almond, and coconut milk available at no extra charge. All espresso drinks available iced.
        </p>
      </div>
    </section>
  )
}
