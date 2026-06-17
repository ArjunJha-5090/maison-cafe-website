'use client'

import { useInView } from '@/hooks/useInView'
import { content } from '@/config/content'

export default function Location() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.1 })

  return (
    <section id="location" ref={ref} className="bg-espresso py-28 lg:py-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="mb-14 lg:mb-16">
          <p
            className={`anim-ready ${inView ? 'in-view' : ''} font-sans text-[10px] tracking-[0.4em] uppercase text-cinnamon mb-5 flex items-center gap-3`}
          >
            <span className="w-8 h-px bg-cinnamon" />
            {content.location.overline}
          </p>
          <h2
            className={`anim-ready delay-150 ${inView ? 'in-view' : ''} font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] text-cream leading-tight`}
          >
            {content.location.headline}
          </h2>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left — Info */}
          <div className="space-y-10">
            {/* Address */}
            <div className={`anim-ready ${inView ? 'in-view' : ''} delay-200`}>
              <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-cinnamon mb-3">
                Address
              </p>
              <p className="font-serif text-xl text-cream">
                {content.location.address}
              </p>
              <p className="font-serif text-xl text-cream/60">
                {content.location.city}
              </p>
            </div>

            {/* Hours */}
            <div className={`anim-ready delay-250 ${inView ? 'in-view' : ''}`}>
              <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-cinnamon mb-4">
                Hours
              </p>
              <div className="space-y-3">
                {content.location.hours.map((h) => (
                  <div key={h.day} className="flex justify-between items-baseline gap-8 border-b border-cream/8 pb-3">
                    <span className="font-sans text-sm text-cream/60">{h.day}</span>
                    <span className="font-serif text-base text-cream">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className={`anim-ready delay-300 ${inView ? 'in-view' : ''}`}>
              <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-cinnamon mb-4">
                Contact
              </p>
              <div className="space-y-2">
                <a
                  href={`tel:${content.location.phone}`}
                  className="block font-sans text-sm text-cream/60 hover:text-cream transition-colors"
                >
                  {content.location.phone}
                </a>
                <a
                  href={`mailto:${content.location.email}`}
                  className="block font-sans text-sm text-cream/60 hover:text-cream transition-colors"
                >
                  {content.location.email}
                </a>
              </div>
            </div>

            {/* CTA */}
            <div className={`anim-ready delay-400 ${inView ? 'in-view' : ''}`}>
              <a
                href={content.location.ctaHref}
                className="group inline-flex items-center gap-3 bg-cinnamon text-cream font-sans text-[11px] tracking-[0.25em] uppercase px-8 py-4 hover:bg-terracotta transition-all duration-400"
              >
                {content.location.ctaLabel}
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>

          {/* Right — Map */}
          <div className={`anim-slide-right delay-200 ${inView ? 'in-view' : ''}`}>
            <div className="relative w-full h-[400px] lg:h-full min-h-[400px] overflow-hidden">
              <iframe
                src={content.location.mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(80%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Maison Café Location"
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
