'use client'

import { useState } from 'react'
import Link from 'next/link'
import { content } from '@/config/content'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubscribed(true)
  }

  return (
    <footer className="bg-espresso-mid border-t border-cream/5">
      {/* Newsletter Banner */}
      <div className="border-b border-cream/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <div>
              <h3 className="font-serif text-3xl lg:text-4xl text-cream mb-3 italic">
                {content.footer.newsletter.headline}
              </h3>
              <p className="font-sans text-sm text-cream/45 leading-relaxed">
                {content.footer.newsletter.subtext}
              </p>
            </div>
            {subscribed ? (
              <div className="font-serif text-cream/60 italic text-lg">
                Thank you — you're on the list.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-0">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={content.footer.newsletter.placeholder}
                  required
                  className="flex-1 bg-cream/5 border border-cream/15 text-cream placeholder:text-cream/30 font-sans text-sm px-5 py-4 outline-none focus:border-cinnamon transition-colors"
                />
                <button
                  type="submit"
                  className="bg-cinnamon text-cream font-sans text-[11px] tracking-[0.25em] uppercase px-6 py-4 hover:bg-terracotta transition-colors duration-300 whitespace-nowrap"
                >
                  {content.footer.newsletter.cta}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-2">
            <Link
              href="/"
              className="font-serif text-2xl tracking-[0.35em] text-cream block mb-5"
            >
              {content.brand.logo}
            </Link>
            <p className="font-sans text-sm text-cream/40 leading-relaxed max-w-[220px] mb-8">
              {content.footer.tagline}
            </p>
            {/* Social */}
            <div className="flex flex-col gap-2.5">
              {content.footer.social.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  className="font-sans text-[11px] tracking-[0.2em] uppercase text-cream/35 hover:text-cinnamon transition-colors flex items-center gap-3 group"
                >
                  <span className="w-5 h-px bg-current transition-all duration-300 group-hover:w-8" />
                  {s.name}
                  <span className="text-cream/20">{s.handle}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(content.footer.nav).map(([heading, links]) => (
            <div key={heading}>
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-cinnamon mb-5">
                {heading}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-sans text-sm text-cream/40 hover:text-cream/80 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-cream/8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="font-sans text-[11px] text-cream/25">
            {content.footer.legal}
          </p>
          <div className="flex gap-6">
            <Link
              href="/edit-guide"
              className="font-sans text-[11px] text-cream/25 hover:text-cinnamon transition-colors tracking-[0.15em]"
            >
              Edit Guide
            </Link>
            <a href="#" className="font-sans text-[11px] text-cream/25 hover:text-cream/50 transition-colors">
              Privacy
            </a>
            <a href="#" className="font-sans text-[11px] text-cream/25 hover:text-cream/50 transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
