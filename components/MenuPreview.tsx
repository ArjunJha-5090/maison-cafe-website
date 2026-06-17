'use client'

import { useState } from 'react'
import { useInView } from '@/hooks/useInView'
import { content } from '@/config/content'

type Category = keyof typeof content.menu.items

export default function MenuPreview() {
  const [activeTab, setActiveTab] = useState<Category>('Drinks')
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.05 })

  const items = content.menu.items[activeTab] ?? []

  return (
    <section id="menu" ref={ref} className="bg-beige py-28 lg:py-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="mb-14 lg:mb-18">
          <p
            className={`anim-ready ${inView ? 'in-view' : ''} font-sans text-[10px] tracking-[0.4em] uppercase text-cinnamon mb-5 flex items-center gap-3`}
          >
            <span className="w-8 h-px bg-cinnamon" />
            {content.menu.overline}
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2
              className={`anim-ready delay-150 ${inView ? 'in-view' : ''} font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] text-espresso leading-tight`}
            >
              {content.menu.headline}
            </h2>
            <p
              className={`anim-ready delay-200 ${inView ? 'in-view' : ''} font-sans text-sm text-espresso/45 max-w-xs lg:text-right`}
            >
              All items made fresh daily. Seasonal availability may vary.
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div
          className={`anim-ready delay-250 ${inView ? 'in-view' : ''} flex gap-0 border-b border-espresso/15 mb-12 overflow-x-auto`}
        >
          {content.menu.categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat as Category)}
              className={`font-sans text-[11px] tracking-[0.25em] uppercase px-6 py-4 whitespace-nowrap transition-all duration-300 relative flex-shrink-0 ${
                activeTab === cat
                  ? 'text-espresso'
                  : 'text-espresso/40 hover:text-espresso/70'
              }`}
            >
              {cat}
              <span
                className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-cinnamon transition-transform duration-400 origin-left ${
                  activeTab === cat ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <div
              key={item.name}
              className="group bg-off-white overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-500"
              style={{
                animation: inView ? `slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.08}s both` : 'none',
              }}
            >
              {/* Image */}
              <div className="img-zoom aspect-square overflow-hidden bg-beige">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-serif text-base text-espresso leading-tight">
                    {item.name}
                  </h3>
                  <span className="font-sans text-sm font-medium text-cinnamon shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="font-sans text-xs text-espresso/45 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`anim-ready delay-400 ${inView ? 'in-view' : ''} mt-14 text-center`}
        >
          <a
            href="#location"
            className="group inline-flex items-center gap-3 font-sans text-[11px] tracking-[0.25em] uppercase border border-espresso/25 text-espresso px-10 py-4 hover:bg-espresso hover:text-cream transition-all duration-400"
          >
            View Full Menu
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
