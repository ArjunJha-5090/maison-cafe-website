import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import Navigation from '@/components/Navigation'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Maison Café — Crafted Daily. Served Fresh.',
  description:
    'A specialty café and artisan bakery crafting exceptional coffee and handmade pastries daily in Brooklyn.',
  keywords: ['café', 'artisan bakery', 'specialty coffee', 'pastries', 'sourdough', 'Brooklyn'],
  openGraph: {
    title: 'Maison Café',
    description: 'Crafted Daily. Served Fresh.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-off-white text-espresso antialiased">
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  )
}
