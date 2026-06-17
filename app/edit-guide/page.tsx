import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Edit Guide — Maison Café',
  description: 'How to edit the Maison Café website — text, images, menu items, colors, and more.',
}

const sections = [
  {
    id: 'overview',
    title: 'Overview',
    icon: '◈',
    content: (
      <>
        <p>
          The site is built with <strong>Next.js</strong> and <strong>Tailwind CSS</strong>. Almost
          everything you'll ever want to change — text, images, menu items, hours, contact info — is
          stored in one file:
        </p>
        <CodeBlock path="config/content.ts" />
        <p>
          Edit that file, save, and the changes appear instantly in your browser (hot reload). No
          need to touch any component code for content updates.
        </p>
        <Callout type="tip">
          For design changes (colors, fonts, spacing) edit <code>tailwind.config.ts</code> and{' '}
          <code>app/globals.css</code> instead.
        </Callout>
      </>
    ),
  },
  {
    id: 'text',
    title: 'Changing Text',
    icon: '✦',
    content: (
      <>
        <p>
          All site text lives in <code>config/content.ts</code>. Open that file and you'll see
          clearly-labelled sections for every part of the page.
        </p>
        <h4 className="font-serif text-xl text-espresso mt-8 mb-3">Example — Hero Headline</h4>
        <p>Find this block in <code>config/content.ts</code>:</p>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-3">
{`hero: {
  overline: 'Specialty Café & Artisan Bakery',
  headline1: 'Crafted',        // ← Change this
  headline2: 'Daily.',         // ← Change this
  headline3: 'Served Fresh.',  // ← Change this
  subtext: 'Where every morning begins...',
  ...
}`}
        </pre>
        <p className="mt-4">Change the values in quotes. Save the file. Done.</p>

        <h4 className="font-serif text-xl text-espresso mt-8 mb-3">Brand Name</h4>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-3">
{`brand: {
  name: 'Maison Café',  // ← Full brand name
  logo: 'MAISON',       // ← Logo text (all-caps in nav/footer)
  tagline: 'Crafted Daily. Served Fresh.',
}`}
        </pre>

        <h4 className="font-serif text-xl text-espresso mt-8 mb-3">Story Section Text</h4>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-3">
{`story: {
  headline: 'Born from a love of honest ingredients.',
  body: [
    'First paragraph text goes here...',
    'Second paragraph text goes here...',
  ],
  pullQuote: '"Your memorable quote here."',
}`}
        </pre>
      </>
    ),
  },
  {
    id: 'images',
    title: 'Replacing Images',
    icon: '◎',
    content: (
      <>
        <p>
          Images are referenced by URL in <code>config/content.ts</code>. You can use:
        </p>
        <ul className="list-none space-y-2 mt-4">
          <li className="flex items-start gap-3">
            <span className="text-cinnamon mt-0.5">→</span>
            <span>
              <strong>Online images</strong> — paste any HTTPS image URL (Unsplash, Cloudinary, your
              CDN)
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-cinnamon mt-0.5">→</span>
            <span>
              <strong>Local images</strong> — put your file in the <code>public/images/</code> folder
              and use <code>/images/your-photo.jpg</code>
            </span>
          </li>
        </ul>

        <h4 className="font-serif text-xl text-espresso mt-8 mb-3">Hero Images (3 images)</h4>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-3">
{`hero: {
  images: [
    'https://images.unsplash.com/photo-xxx?w=900',  // Main large image
    'https://images.unsplash.com/photo-yyy?w=700',  // Bottom-left image
    'https://images.unsplash.com/photo-zzz?w=600',  // Floating accent image
  ],
}`}
        </pre>

        <h4 className="font-serif text-xl text-espresso mt-8 mb-3">
          Story Section Image
        </h4>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-3">
{`story: {
  image: 'https://your-image-url.com/photo.jpg',
  imageAlt: 'Description for accessibility',
}`}
        </pre>

        <h4 className="font-serif text-xl text-espresso mt-8 mb-3">
          Experience Banner Image
        </h4>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-3">
{`experience: {
  bannerImage: 'https://your-image-url.com/wide-photo.jpg',
}`}
        </pre>

        <h4 className="font-serif text-xl text-espresso mt-8 mb-3">Gallery Images</h4>
        <p>Add, remove, or swap images in the gallery array:</p>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-3">
{`gallery: {
  images: [
    { src: '/images/my-photo-1.jpg', alt: 'Describe the photo', size: 'square' },
    { src: '/images/my-photo-2.jpg', alt: 'Describe the photo', size: 'wide' },
    { src: '/images/my-photo-3.jpg', alt: 'Describe the photo', size: 'tall' },
    // Add more objects here to add more images
  ],
}`}
        </pre>

        <Callout type="tip">
          Recommended image dimensions: Hero 1600×1100px, Story 900×1100px, Gallery 800×800px.
          Use JPEG or WebP at 80–85% quality for best performance.
        </Callout>

        <h4 className="font-serif text-xl text-espresso mt-8 mb-3">
          Using Local Images (Step-by-step)
        </h4>
        <ol className="space-y-3 list-none counter-list">
          {[
            'Create a folder: public/images/ inside the project root if it doesn\'t exist.',
            'Copy your photo file into public/images/ (e.g. my-bread.jpg).',
            'In config/content.ts, replace the URL with: \'/images/my-bread.jpg\'',
            'Save — the image will appear immediately.',
          ].map((step, i) => (
            <li key={i} className="flex gap-4">
              <span className="font-serif text-cinnamon text-lg leading-snug shrink-0 w-6">
                {i + 1}.
              </span>
              <span className="text-espresso/70">{step}</span>
            </li>
          ))}
        </ol>
      </>
    ),
  },
  {
    id: 'menu',
    title: 'Editing the Menu',
    icon: '◇',
    content: (
      <>
        <p>
          Menu items are in four category arrays inside <code>config/content.ts</code>. Each item
          follows this structure:
        </p>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-4">
{`{
  name: 'Butter Croissant',
  description: 'Classic laminated dough, 72-hour process',
  price: '$4.50',
  image: 'https://your-image-url.com/croissant.jpg',
}`}
        </pre>

        <h4 className="font-serif text-xl text-espresso mt-8 mb-3">Adding a New Item</h4>
        <p>Find the category you want (Drinks, Pastries, Bread, or Seasonal) and add a new object:</p>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-3">
{`Pastries: [
  // ...existing items...
  {
    name: 'Cardamom Roll',          // ← Item name
    description: 'Warm spiced dough, cream cheese glaze',  // ← Short description
    price: '$5.50',                 // ← Price
    image: '/images/roll.jpg',      // ← Image URL
  },
],`}
        </pre>

        <h4 className="font-serif text-xl text-espresso mt-8 mb-3">Removing an Item</h4>
        <p>
          Simply delete the entire object <code>{'{ name: ..., description: ..., price: ..., image: ... }'}</code>{' '}
          from the array. Make sure to also remove the trailing comma if it's the last item.
        </p>

        <h4 className="font-serif text-xl text-espresso mt-8 mb-3">Adding a New Category Tab</h4>
        <p>
          1. Add the category name to <code>categories</code> array:
        </p>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-3">
{`categories: ['Drinks', 'Pastries', 'Bread', 'Seasonal', 'Sandwiches'],`}
        </pre>
        <p className="mt-4">
          2. Add a matching key to the <code>items</code> object with an array of items:
        </p>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-3">
{`items: {
  // ...existing categories...
  Sandwiches: [
    { name: 'Avocado Toast', description: '...', price: '$9.00', image: '...' },
  ],
}`}
        </pre>
      </>
    ),
  },
  {
    id: 'hours',
    title: 'Hours & Location',
    icon: '◉',
    content: (
      <>
        <p>Update opening hours, address, phone, and email in the location section:</p>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-4">
{`location: {
  address: '42 Ember Lane, Williamsburg',  // ← Street address
  city: 'Brooklyn, NY 11211',              // ← City, state, zip
  phone: '+1 (718) 555-0192',             // ← Phone number
  email: 'hello@maisoncafe.com',          // ← Contact email
  hours: [
    { day: 'Monday – Friday', time: '7:00 AM – 6:00 PM' },
    { day: 'Saturday',        time: '8:00 AM – 7:00 PM' },
    { day: 'Sunday',          time: '8:00 AM – 5:00 PM' },
    // Add more day rows as needed
  ],
}`}
        </pre>

        <h4 className="font-serif text-xl text-espresso mt-8 mb-3">Changing the Map</h4>
        <p>
          1. Go to <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-cinnamon underline">maps.google.com</a> and search for your location.
        </p>
        <p className="mt-2">
          2. Click <strong>Share → Embed a map → Copy HTML</strong>.
        </p>
        <p className="mt-2">3. Extract just the <code>src="..."</code> URL from that HTML.</p>
        <p className="mt-2">4. Paste it as the <code>mapSrc</code> value:</p>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-3">
{`mapSrc: 'https://www.google.com/maps/embed?pb=...',`}
        </pre>
      </>
    ),
  },
  {
    id: 'colors',
    title: 'Colors & Fonts',
    icon: '◈',
    content: (
      <>
        <p>
          Colors are defined in two places: <code>tailwind.config.ts</code> (the Tailwind color
          palette) and <code>app/globals.css</code> (the CSS custom properties). Change both to
          stay in sync.
        </p>
        <h4 className="font-serif text-xl text-espresso mt-8 mb-3">Color Palette</h4>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-3">
{`// tailwind.config.ts → theme.extend.colors
colors: {
  espresso:     '#1C0F0A',  // Dark background, primary text
  cinnamon:     '#C4622D',  // Accent — buttons, overlines, highlights
  terracotta:   '#B85C38',  // Hover state for cinnamon
  cream:        '#F5E6D3',  // Light text on dark backgrounds
  beige:        '#EDD9C0',  // Section backgrounds
  'off-white':  '#FAF7F2',  // Page background
}`}
        </pre>
        <p className="mt-4">
          Match the same hex values in <code>app/globals.css</code>:
        </p>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-3">
{`/* app/globals.css */
:root {
  --espresso:    #1C0F0A;
  --cinnamon:    #C4622D;
  --terracotta:  #B85C38;
  --cream:       #F5E6D3;
  --beige:       #EDD9C0;
  --off-white:   #FAF7F2;
}`}
        </pre>

        <h4 className="font-serif text-xl text-espresso mt-8 mb-3">Fonts</h4>
        <p>
          Fonts are loaded from Google Fonts in <code>app/layout.tsx</code>. To change fonts:
        </p>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-3">
{`// app/layout.tsx
import { Playfair_Display, Inter } from 'next/font/google'
//         ↑ Serif display font     ↑ Body/UI font
// Replace with any Google Font:
// import { Cormorant_Garamond, DM_Sans } from 'next/font/google'`}
        </pre>
        <Callout type="tip">
          Great serif alternatives: Cormorant Garamond, EB Garamond, Libre Baskerville.
          Great sans alternatives: DM Sans, Plus Jakarta Sans, Outfit.
        </Callout>
      </>
    ),
  },
  {
    id: 'social',
    title: 'Social Links & Footer',
    icon: '◆',
    content: (
      <>
        <p>Update social media handles and footer navigation in <code>config/content.ts</code>:</p>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-4">
{`footer: {
  social: [
    { name: 'Instagram', href: 'https://instagram.com/yourhandle', handle: '@yourhandle' },
    { name: 'TikTok',    href: 'https://tiktok.com/@yourhandle',   handle: '@yourhandle' },
    { name: 'Twitter',   href: 'https://twitter.com/yourhandle',   handle: '@yourhandle' },
    // Add or remove social platforms here
  ],
  nav: {
    Menu:  ['Drinks', 'Pastries', 'Artisan Bread', 'Seasonal Specials'],
    Visit: ['Location & Hours', 'Reservations', 'Private Events', 'Wholesale'],
    About: ['Our Story', 'Our Team', 'Press', 'Careers'],
  },
  legal: '© 2024 Your Café Name. All rights reserved.',
}`}
        </pre>
      </>
    ),
  },
  {
    id: 'testimonials',
    title: 'Testimonials',
    icon: '◻',
    content: (
      <>
        <p>Update customer quotes in the experience section:</p>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono mt-4">
{`experience: {
  testimonials: [
    {
      quote: 'Your customer quote here.',
      author: 'Customer Name',
      role: 'Regular since 2022',
    },
    // Add more testimonial objects here
  ],
}`}
        </pre>
      </>
    ),
  },
  {
    id: 'deploy',
    title: 'Running & Deploying',
    icon: '▲',
    content: (
      <>
        <h4 className="font-serif text-xl text-espresso mb-4">Run Locally</h4>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono">
{`# Install dependencies (first time only)
npm install

# Start development server
npm run dev

# Open http://localhost:3000 in your browser`}
        </pre>

        <h4 className="font-serif text-xl text-espresso mt-8 mb-4">Deploy to Vercel (Free)</h4>
        <ol className="space-y-3 list-none">
          {[
            'Create a free account at vercel.com',
            'Push your project to GitHub (git init, git add ., git commit, git push)',
            'In Vercel dashboard: New Project → Import from GitHub → Select your repo',
            'Click Deploy. Vercel auto-detects Next.js. No config needed.',
            'Your site is live at a .vercel.app URL. Add your custom domain in Settings.',
          ].map((step, i) => (
            <li key={i} className="flex gap-4">
              <span className="font-serif text-cinnamon text-lg leading-snug shrink-0 w-6">
                {i + 1}.
              </span>
              <span className="text-espresso/70">{step}</span>
            </li>
          ))}
        </ol>

        <Callout type="tip">
          After deploying, every time you push a code change to GitHub, Vercel automatically
          rebuilds and republishes your site. No manual re-deploys needed.
        </Callout>

        <h4 className="font-serif text-xl text-espresso mt-8 mb-4">Build for Production</h4>
        <pre className="bg-espresso text-cream/80 rounded-none p-5 text-xs leading-relaxed overflow-x-auto font-mono">
{`npm run build   # Creates optimized production build
npm start       # Serves the production build locally`}
        </pre>
      </>
    ),
  },
]

function CodeBlock({ path }: { path: string }) {
  return (
    <div className="inline-flex items-center gap-2 bg-beige border border-espresso/10 px-4 py-2 my-3 font-mono text-sm text-espresso/70">
      <span className="text-cinnamon">📁</span>
      {path}
    </div>
  )
}

function Callout({ type, children }: { type: 'tip' | 'warning'; children: React.ReactNode }) {
  return (
    <div
      className={`mt-5 border-l-2 pl-5 py-3 ${
        type === 'tip' ? 'border-cinnamon bg-beige/40' : 'border-amber-600 bg-amber-50/50'
      }`}
    >
      <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-cinnamon mb-1.5">
        {type === 'tip' ? '✦ Tip' : '⚠ Note'}
      </p>
      <div className="font-sans text-sm text-espresso/70 leading-relaxed">{children}</div>
    </div>
  )
}

export default function EditGuide() {
  return (
    <div className="min-h-screen bg-off-white">
      {/* Hero */}
      <div className="bg-espresso pt-32 pb-20 px-6 lg:px-10">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-sans text-[10px] tracking-[0.3em] uppercase text-cream/40 hover:text-cream/70 transition-colors mb-10"
          >
            ← Back to Site
          </Link>
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-cinnamon mb-4">
            Site Management
          </p>
          <h1 className="font-serif text-5xl lg:text-6xl text-cream leading-tight mb-6">
            How to Edit
            <br />
            <span className="italic text-cinnamon">Your Website.</span>
          </h1>
          <p className="font-sans text-base text-cream/50 leading-relaxed max-w-xl">
            A complete guide to updating text, images, menu items, colors, and everything
            else on your Maison Café site. No coding experience required for most tasks.
          </p>
        </div>
      </div>

      {/* Quick Nav */}
      <div className="bg-beige border-b border-espresso/10 sticky top-0 z-40 overflow-x-auto">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 flex gap-0">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="font-sans text-[10px] tracking-[0.2em] uppercase text-espresso/40 hover:text-espresso whitespace-nowrap px-4 py-4 border-b-2 border-transparent hover:border-cinnamon transition-all duration-200"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 lg:px-10 py-20">
        <div className="space-y-24">
          {sections.map((section) => (
            <div key={section.id} id={section.id} className="scroll-mt-16">
              {/* Section header */}
              <div className="flex items-center gap-4 mb-8 pb-5 border-b border-espresso/10">
                <span className="font-serif text-2xl text-cinnamon">{section.icon}</span>
                <h2 className="font-serif text-2xl lg:text-3xl text-espresso">
                  {section.title}
                </h2>
              </div>

              {/* Section content */}
              <div className="prose-custom font-sans text-[15px] text-espresso/65 leading-relaxed space-y-4">
                {section.content}
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-24 pt-10 border-t border-espresso/10 text-center">
          <p className="font-serif text-xl text-espresso/40 italic mb-4">
            That's everything you need.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-3 font-sans text-[11px] tracking-[0.25em] uppercase bg-espresso text-cream px-8 py-4 hover:bg-cinnamon transition-colors duration-300"
          >
            Back to Site →
          </Link>
        </div>
      </div>
    </div>
  )
}
