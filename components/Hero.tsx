'use client'

import { useEffect, useRef } from 'react'
import { content } from '@/config/content'

export default function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      if (!parallaxRef.current) return
      const y = window.scrollY
      parallaxRef.current.style.transform = `translateY(${y * 0.25}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-off-white grain-overlay">
      {/* Left Content */}
      <div className="relative z-10 w-full lg:w-[52%] px-6 sm:px-10 lg:px-16 xl:px-24 pt-36 pb-20 lg:pt-28 lg:pb-24">
        {/* Overline */}
        <p className="hero-overline font-sans text-[10px] tracking-[0.4em] uppercase text-cinnamon mb-10 flex items-center gap-3">
          <span className="w-8 h-px bg-cinnamon inline-block" />
          {content.hero.overline}
        </p>

        {/* Headline */}
        <h1 className="font-serif leading-[0.88] mb-8">
          <span className="hero-line-1 block text-[clamp(4rem,9vw,8.5rem)] text-espresso">
            {content.hero.headline1}
          </span>
          <span className="hero-line-2 block text-[clamp(4rem,9vw,8.5rem)] text-espresso italic">
            {content.hero.headline2}
          </span>
          <span className="hero-line-3 block text-[clamp(4rem,9vw,8.5rem)] text-cinnamon">
            {content.hero.headline3}
          </span>
        </h1>

        {/* Divider */}
        <div
          className="hero-sub w-16 h-px bg-espresso/20 mb-8"
          style={{ animationDelay: '0.55s' }}
        />

        {/* Subtext */}
        <p className="hero-sub font-sans text-base lg:text-[17px] leading-relaxed text-espresso/55 max-w-[420px] mb-12">
          {content.hero.subtext}
        </p>

        {/* CTAs */}
        <div className="hero-cta flex flex-col sm:flex-row gap-4">
          <a
            href={content.hero.cta1.href}
            className="group inline-flex items-center justify-center gap-3 bg-espresso text-cream font-sans text-[11px] tracking-[0.22em] uppercase px-8 py-4 hover:bg-cinnamon transition-all duration-400"
          >
            {content.hero.cta1.label}
            <span className="transition-transform duration-300 group-hover:translate-x-1 text-sm">
              →
            </span>
          </a>
          <a
            href={content.hero.cta2.href}
            className="inline-flex items-center justify-center gap-3 border border-espresso/25 text-espresso font-sans text-[11px] tracking-[0.22em] uppercase px-8 py-4 hover:border-espresso hover:bg-espresso hover:text-cream transition-all duration-400"
          >
            {content.hero.cta2.label}
          </a>
        </div>

        {/* Stats strip */}
        <div className="hero-cta mt-16 flex gap-10 pt-10 border-t border-espresso/10">
          {[
            { value: '2018', label: 'Est.' },
            { value: '100%', label: 'Handmade' },
            { value: 'Daily', label: 'Fresh Baked' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-2xl text-espresso">{stat.value}</p>
              <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-espresso/40 mt-0.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Image Collage */}
      <div
        ref={parallaxRef}
        className="hidden lg:block absolute right-0 top-0 w-[52%] h-full parallax-container"
      >
        <div className="relative w-full h-full">
          {/* Main hero image — top right */}
          <div className="hero-img-1 absolute top-0 right-0 w-[88%] h-[65%] img-zoom">
            <img
              src={content.hero.images[0]}
              alt="Specialty coffee"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-espresso/10" />
          </div>

          {/* Bottom left image */}
          <div className="hero-img-2 float-1 absolute bottom-[5%] left-[2%] w-[50%] h-[40%] img-zoom shadow-2xl shadow-espresso/20">
            <img
              src={content.hero.images[1]}
              alt="Fresh pastries"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Middle accent image */}
          <div className="hero-img-3 float-2 absolute bottom-[30%] right-[5%] w-[36%] h-[30%] img-zoom shadow-xl shadow-espresso/20">
            <img
              src={content.hero.images[2]}
              alt="Artisan bread"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Decorative vertical line */}
          <div className="absolute left-0 top-1/4 h-1/2 flex flex-col items-center gap-3">
            <div
              className="w-px flex-1 bg-espresso/15"
              style={{ animation: 'lineDrop 1.4s var(--ease-expo) 0.6s both' }}
            />
          </div>

          {/* Year badge */}
          <div className="hero-img-1 absolute top-[68%] right-[6%] bg-cream px-5 py-3 shadow-lg">
            <p className="font-serif text-xs text-espresso/60 italic">Since</p>
            <p className="font-serif text-2xl font-bold text-espresso -mt-1">2018</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-8 left-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-espresso/60">
          Scroll
        </span>
        <div className="w-px h-10 bg-espresso/30" />
      </div>
    </section>
  )
}
