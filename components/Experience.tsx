'use client'

import { useEffect, useRef } from 'react'
import { useInView } from '@/hooks/useInView'
import { content } from '@/config/content'

export default function Experience() {
  const bannerRef = useRef<HTMLDivElement>(null)
  const { ref: testimonialsRef, inView } = useInView<HTMLDivElement>({ threshold: 0.1 })

  useEffect(() => {
    const onScroll = () => {
      if (!bannerRef.current) return
      const rect = bannerRef.current.getBoundingClientRect()
      const offset = rect.top * 0.3
      const img = bannerRef.current.querySelector('img') as HTMLImageElement | null
      if (img) img.style.transform = `translateY(${-offset}px) scale(1.15)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="experience" className="bg-off-white">
      {/* Full-width parallax banner */}
      <div
        ref={bannerRef}
        className="relative w-full h-[75vh] lg:h-[90vh] overflow-hidden"
      >
        <img
          src={content.experience.bannerImage}
          alt="Maison Café interior"
          className="absolute inset-0 w-full h-full object-cover scale-[1.15]"
          style={{ willChange: 'transform' }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-espresso/55" />

        {/* Centered text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="font-sans text-[10px] tracking-[0.45em] uppercase text-cinnamon mb-8">
            {content.experience.overline}
          </p>
          <h2 className="font-serif text-[clamp(3rem,7vw,6.5rem)] text-cream leading-[0.9] mb-6 italic">
            {content.experience.headline}
          </h2>
          <p className="font-sans text-base lg:text-lg text-cream/65 max-w-lg leading-relaxed">
            {content.experience.subtext}
          </p>
          <div className="mt-12 w-px h-16 bg-cream/30" />
        </div>
      </div>

      {/* Testimonials */}
      <div
        ref={testimonialsRef}
        className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32"
      >
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {content.experience.testimonials.map((t, i) => (
            <div
              key={i}
              className={`anim-ready ${inView ? 'in-view' : ''}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {/* Quote mark */}
              <div className="font-serif text-6xl text-cinnamon/25 leading-none mb-4 select-none">
                "
              </div>
              <p className="font-serif text-lg lg:text-xl text-espresso leading-[1.6] italic mb-6">
                {t.quote}
              </p>
              <div className="flex items-center gap-4 pt-6 border-t border-espresso/10">
                {/* Avatar placeholder */}
                <div className="w-10 h-10 rounded-full bg-beige flex items-center justify-center">
                  <span className="font-serif text-espresso/60 text-sm">
                    {t.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-sans text-sm font-medium text-espresso">{t.author}</p>
                  <p className="font-sans text-[11px] text-espresso/45 mt-0.5">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
