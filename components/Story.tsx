'use client'

import { useInView } from '@/hooks/useInView'
import { content } from '@/config/content'

export default function Story() {
  const { ref: sectionRef, inView } = useInView<HTMLElement>({ threshold: 0.08 })
  const { ref: imgRef, inView: imgInView } = useInView<HTMLDivElement>({ threshold: 0.1 })

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative bg-cream overflow-hidden py-28 lg:py-40"
    >
      {/* Section number watermark */}
      <div className="absolute top-12 right-10 font-serif text-[10rem] lg:text-[15rem] leading-none text-espresso/[0.03] select-none pointer-events-none">
        01
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Text */}
          <div className="order-2 lg:order-1">
            <p
              className={`anim-ready ${inView ? 'in-view' : ''} font-sans text-[10px] tracking-[0.4em] uppercase text-cinnamon mb-6 flex items-center gap-3`}
            >
              <span className="w-8 h-px bg-cinnamon" />
              {content.story.overline}
            </p>

            <h2
              className={`anim-ready delay-150 ${inView ? 'in-view' : ''} font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] text-espresso leading-[1.1] mb-8 text-balance`}
            >
              {content.story.headline}
            </h2>

            <div className="space-y-5 mb-10">
              {content.story.body.map((para, i) => (
                <p
                  key={i}
                  className={`anim-ready ${inView ? 'in-view' : ''} font-sans text-[15px] lg:text-base leading-[1.85] text-espresso/60`}
                  style={{ transitionDelay: `${0.25 + i * 0.1}s` }}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Pull quote */}
            <blockquote
              className={`anim-ready delay-400 ${inView ? 'in-view' : ''} border-l-2 border-cinnamon pl-6 py-2 mb-10`}
            >
              <p className="font-serif text-lg lg:text-xl italic text-espresso/75">
                {content.story.pullQuote}
              </p>
            </blockquote>

            <a
              href="#offerings"
              className={`anim-ready delay-500 ${inView ? 'in-view' : ''} group inline-flex items-center gap-3 font-sans text-[11px] tracking-[0.25em] uppercase text-espresso hover:text-cinnamon transition-colors duration-300`}
            >
              Our Offerings
              <span className="w-8 h-px bg-current transition-all duration-400 group-hover:w-14" />
            </a>
          </div>

          {/* Right — Image */}
          <div className="order-1 lg:order-2" ref={imgRef}>
            <div
              className={`anim-slide-right ${imgInView ? 'in-view' : ''} relative`}
            >
              {/* Main image */}
              <div className="relative img-zoom aspect-[4/5] overflow-hidden">
                <img
                  src={content.story.image}
                  alt={content.story.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/20 to-transparent" />
              </div>

              {/* Floating accent card */}
              <div
                className={`anim-scale delay-300 ${imgInView ? 'in-view' : ''} absolute -bottom-8 -left-8 lg:-left-12 bg-espresso text-cream p-8 max-w-[200px]`}
              >
                <p className="font-serif text-4xl font-bold text-cinnamon">6</p>
                <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-cream/70 mt-1">
                  Years of craft
                </p>
                <p className="font-sans text-xs text-cream/50 mt-3 leading-relaxed">
                  Baking with the same passion since day one.
                </p>
              </div>

              {/* Top accent line */}
              <div
                className={`anim-fade delay-200 ${imgInView ? 'in-view' : ''} absolute -top-4 -right-4 w-24 h-24 border border-cinnamon/25`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
