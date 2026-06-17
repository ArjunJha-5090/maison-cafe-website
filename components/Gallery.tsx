'use client'

import { useState } from 'react'
import { useInView } from '@/hooks/useInView'
import { content } from '@/config/content'

export default function Gallery() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.05 })
  const [lightbox, setLightbox] = useState<string | null>(null)

  // Split images into 3 columns for masonry
  const col1 = content.gallery.images.filter((_, i) => i % 3 === 0)
  const col2 = content.gallery.images.filter((_, i) => i % 3 === 1)
  const col3 = content.gallery.images.filter((_, i) => i % 3 === 2)

  return (
    <section id="gallery" ref={ref} className="bg-cream py-28 lg:py-40 overflow-hidden">
      {/* Section number watermark */}
      <div className="absolute font-serif text-[12rem] leading-none text-espresso/[0.025] select-none pointer-events-none overflow-hidden">
        04
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="mb-14 lg:mb-16">
          <p
            className={`anim-ready ${inView ? 'in-view' : ''} font-sans text-[10px] tracking-[0.4em] uppercase text-cinnamon mb-5 flex items-center gap-3`}
          >
            <span className="w-8 h-px bg-cinnamon" />
            {content.gallery.overline}
          </p>
          <h2
            className={`anim-ready delay-150 ${inView ? 'in-view' : ''} font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] text-espresso leading-tight`}
          >
            {content.gallery.headline}
          </h2>
        </div>

        {/* Masonry Grid */}
        <div className="hidden lg:grid grid-cols-3 gap-4">
          {[col1, col2, col3].map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-4">
              {col.map((img, imgIdx) => {
                const globalIdx = colIdx + imgIdx * 3
                const isWide = img.size === 'wide'
                return (
                  <div
                    key={img.src}
                    className={`anim-fade ${inView ? 'in-view' : ''} img-zoom relative overflow-hidden cursor-pointer group`}
                    style={{ transitionDelay: `${(globalIdx % 9) * 0.07}s` }}
                    onClick={() => setLightbox(img.src)}
                  >
                    <div className={`relative ${isWide ? 'aspect-[16/9]' : imgIdx % 2 === 0 ? 'aspect-[4/5]' : 'aspect-square'}`}>
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-full object-cover"
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/25 transition-all duration-500 flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-sans text-[10px] tracking-[0.3em] uppercase text-cream">
                          View
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* Mobile — 2-column grid */}
        <div className="grid lg:hidden grid-cols-2 gap-3">
          {content.gallery.images.map((img, i) => (
            <div
              key={img.src}
              className={`anim-fade ${inView ? 'in-view' : ''} img-zoom relative overflow-hidden cursor-pointer aspect-square`}
              style={{ transitionDelay: `${i * 0.06}s` }}
              onClick={() => setLightbox(img.src)}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-espresso/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-cream/70 hover:text-cream font-sans text-[10px] tracking-[0.3em] uppercase transition-colors"
          >
            Close ✕
          </button>
          <img
            src={lightbox}
            alt="Gallery image"
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
