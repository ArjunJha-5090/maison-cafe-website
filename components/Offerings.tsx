'use client'

import { useInView } from '@/hooks/useInView'
import { content } from '@/config/content'

export default function Offerings() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.05 })

  return (
    <section id="offerings" ref={ref} className="relative bg-off-white py-28 lg:py-40 overflow-hidden">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-16 lg:mb-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p
              className={`anim-ready ${inView ? 'in-view' : ''} font-sans text-[10px] tracking-[0.4em] uppercase text-cinnamon mb-5 flex items-center gap-3`}
            >
              <span className="w-8 h-px bg-cinnamon" />
              What We Make
            </p>
            <h2
              className={`anim-ready delay-150 ${inView ? 'in-view' : ''} font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] text-espresso leading-tight`}
            >
              Our Signature
              <br />
              <span className="italic text-cinnamon">Offerings.</span>
            </h2>
          </div>
          <p
            className={`anim-ready delay-200 ${inView ? 'in-view' : ''} font-sans text-sm text-espresso/50 leading-relaxed max-w-xs lg:text-right lg:pb-2`}
          >
            Made with purpose, every single day. No shortcuts, no compromises.
          </p>
        </div>
      </div>

      {/* Offerings Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {content.offerings.map((item, i) => (
            <div
              key={item.id}
              className={`anim-ready ${inView ? 'in-view' : ''} offering-card group relative cursor-pointer`}
              style={{ transitionDelay: `${0.1 + i * 0.12}s` }}
            >
              {/* Image */}
              <div className="relative aspect-[3/4] img-zoom overflow-hidden bg-beige">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />

                {/* Hover overlay */}
                <div className="card-overlay absolute inset-0 bg-espresso/60 flex items-end p-6">
                  <div className="card-content">
                    <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-cinnamon mb-2">
                      {item.tag}
                    </p>
                    <p className="font-serif text-xl text-cream italic mb-3">
                      {item.title}
                    </p>
                    <p className="font-sans text-xs text-cream/70 leading-relaxed mb-5">
                      {item.description}
                    </p>
                    <span className="inline-flex items-center gap-2 font-sans text-[10px] tracking-[0.25em] uppercase text-cream group-hover:text-cinnamon transition-colors">
                      Explore <span>→</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Card footer */}
              <div className="pt-4 pb-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-serif text-lg text-espresso">{item.title}</p>
                    <p className="font-sans text-xs text-espresso/45 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-cinnamon border border-cinnamon/30 px-2.5 py-1 mt-0.5 shrink-0">
                    {item.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
