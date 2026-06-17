'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { content } from '@/config/content'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? 'bg-off-white/96 backdrop-blur-md shadow-[0_1px_0_0_rgba(28,15,10,0.08)] py-4'
          : 'bg-transparent py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className={`font-serif text-xl tracking-[0.35em] font-medium transition-colors duration-300 ${
            scrolled ? 'text-espresso' : 'text-espresso'
          }`}
        >
          {content.brand.logo}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {content.nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-sans text-[11px] tracking-[0.25em] uppercase text-espresso/60 hover:text-espresso transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-cinnamon group-hover:w-full transition-all duration-400 ease-expo-out" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href={content.nav.cta.href}
            className="group font-sans text-[11px] tracking-[0.2em] uppercase bg-espresso text-cream px-7 py-3.5 hover:bg-cinnamon transition-all duration-400 flex items-center gap-2.5"
          >
            {content.nav.cta.label}
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden flex flex-col gap-[5px] p-2 -mr-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          <span
            className={`block w-6 h-[1px] bg-espresso transition-all duration-400 origin-center ${
              mobileOpen ? 'rotate-45 translate-y-[6px]' : ''
            }`}
          />
          <span
            className={`block w-6 h-[1px] bg-espresso transition-all duration-300 ${
              mobileOpen ? 'opacity-0 scale-x-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-[1px] bg-espresso transition-all duration-400 origin-center ${
              mobileOpen ? '-rotate-45 -translate-y-[6px]' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-expo-out ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-off-white/96 backdrop-blur-md border-t border-espresso/8 px-6 pt-6 pb-8 flex flex-col gap-1">
          {content.nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-sans text-[11px] tracking-[0.25em] uppercase text-espresso/60 hover:text-espresso py-3 border-b border-espresso/8 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={content.nav.cta.href}
            onClick={() => setMobileOpen(false)}
            className="mt-4 font-sans text-[11px] tracking-[0.2em] uppercase bg-espresso text-cream text-center px-6 py-4 hover:bg-cinnamon transition-colors"
          >
            {content.nav.cta.label}
          </a>
        </div>
      </div>
    </header>
  )
}
