// ============================================================
//  MAISON CAFÉ — EDITABLE CONTENT CONFIG
//  Edit this file to update all text and images on the site.
//  See /edit-guide for full instructions.
// ============================================================

export const content = {
  brand: {
    name: 'Maison Café',
    logo: 'MAISON',
    tagline: 'Crafted Daily. Served Fresh.',
  },

  nav: {
    links: [
      { label: 'Menu', href: '#menu' },
      { label: 'Our Story', href: '#story' },
      { label: 'Gallery', href: '#gallery' },
      { label: 'Visit', href: '#location' },
    ],
    cta: { label: 'Order Online', href: '#location' },
  },

  hero: {
    overline: 'Specialty Café & Artisan Bakery',
    headline1: 'Crafted',
    headline2: 'Daily.',
    headline3: 'Served Fresh.',
    subtext:
      'Where every morning begins with intention — hand-pulled espresso, slow-fermented sourdough, and pastries made before dawn.',
    cta1: { label: 'Explore Menu', href: '#menu' },
    cta2: { label: 'Find Us', href: '#location' },
    // Replace these with your own image URLs or local paths like '/images/hero-1.jpg'
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700&q=85',
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=85',
    ],
  },

  story: {
    overline: '01 — Our Story',
    headline: 'Born from a love of honest ingredients.',
    body: [
      'We opened our doors in 2018 with a simple belief: that great food and coffee are acts of care. Every loaf is shaped by hand, every espresso pull is measured with precision, and every pastry is made from local, seasonal ingredients we choose ourselves.',
      'Our bakers arrive at 3am. Our baristas train for months. Not because we have to — because the extra hour, the extra degree, the extra attention to every detail is what makes the difference between good and unforgettable.',
    ],
    pullQuote: '"We don\'t cut corners. We just make better corners."',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=85',
    imageAlt: 'Inside Maison Café',
  },

  offerings: [
    {
      id: 1,
      title: 'Specialty Coffee',
      description: 'Single-origin beans roasted locally. Brewed with precision.',
      tag: 'Signature',
      image: 'https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=800&q=85',
    },
    {
      id: 2,
      title: 'Fresh Pastries',
      description: 'Croissants, morning buns, and tarts. Made before dawn.',
      tag: 'Daily Bake',
      image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=85',
    },
    {
      id: 3,
      title: 'Artisan Bread',
      description: 'Slow-fermented sourdough and country loaves. Stone-baked.',
      tag: 'Baked Fresh',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=85',
    },
    {
      id: 4,
      title: 'Seasonal Specials',
      description: 'A rotating menu celebrating the very best of each season.',
      tag: 'Limited',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&q=85',
    },
  ],

  experience: {
    overline: '02 — The Space',
    headline: 'A place to slow down.',
    subtext:
      'Sunlit mornings, the scent of fresh bread, a cup that feels like a small ceremony. Come as you are.',
    bannerImage:
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1800&q=85',
    testimonials: [
      {
        quote:
          'The best croissant I\'ve had outside of Paris. I come every weekend without fail.',
        author: 'Sarah M.',
        role: 'Regular since 2019',
      },
      {
        quote:
          'Maison is my office, my thinking space, my ritual. The staff remember your name.',
        author: 'James K.',
        role: 'Coffee Enthusiast',
      },
      {
        quote:
          'The sourdough alone is worth the trip. But the flat white keeps me coming back daily.',
        author: 'Priya R.',
        role: 'Local Food Writer',
      },
    ],
  },

  menu: {
    overline: '03 — The Menu',
    headline: 'Thoughtfully prepared.',
    categories: ['Drinks', 'Pastries', 'Bread', 'Seasonal'],
    items: {
      Drinks: [
        {
          name: 'Maison Flat White',
          description: 'Single-origin espresso, silky steamed milk',
          price: '$5.50',
          image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&q=80',
        },
        {
          name: 'Pourover Ritual',
          description: 'Ethiopian Yirgacheffe, bright and floral',
          price: '$6.00',
          image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80',
        },
        {
          name: 'Iced Brown Sugar Latte',
          description: 'Espresso, oat milk, brown sugar syrup',
          price: '$6.50',
          image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80',
        },
        {
          name: 'Ceremonial Matcha',
          description: 'Japanese matcha, steamed oat milk',
          price: '$6.00',
          image: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=500&q=80',
        },
      ],
      Pastries: [
        {
          name: 'Butter Croissant',
          description: 'Classic laminated dough, 72-hour process',
          price: '$4.50',
          image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80',
        },
        {
          name: 'Morning Bun',
          description: 'Orange zest, cinnamon, caramelized sugar',
          price: '$5.00',
          image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500&q=80',
        },
        {
          name: 'Almond Croissant',
          description: 'Twice-baked with frangipane, toasted almonds',
          price: '$5.50',
          image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=500&q=80',
        },
        {
          name: 'Seasonal Tart',
          description: 'Rotating fruit, vanilla custard',
          price: '$6.00',
          image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=500&q=80',
        },
      ],
      Bread: [
        {
          name: 'Country Sourdough',
          description: '72-hour ferment, stone-baked, whole loaf',
          price: '$12.00',
          image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80',
        },
        {
          name: 'Seeded Rye',
          description: 'Dark rye, sunflower, pumpkin seeds',
          price: '$13.00',
          image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=500&q=80',
        },
        {
          name: 'Focaccia',
          description: 'Rosemary, sea salt, olive oil drizzle',
          price: '$8.00',
          image: 'https://images.unsplash.com/photo-1600398137774-9b5d0ac87e7c?w=500&q=80',
        },
        {
          name: 'Brioche Loaf',
          description: 'Enriched dough, light and buttery, sliced',
          price: '$10.00',
          image: 'https://images.unsplash.com/photo-1612716338952-0e4ecc562f6c?w=500&q=80',
        },
      ],
      Seasonal: [
        {
          name: 'Strawberry Galette',
          description: 'Fresh strawberries, almond cream, flaky pastry',
          price: '$7.00',
          image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=500&q=80',
        },
        {
          name: 'Summer Berry Cake',
          description: 'Seasonal berries, cream, light sponge',
          price: '$8.50',
          image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80',
        },
        {
          name: 'Cold Brew Float',
          description: 'Cold brew, vanilla ice cream, coffee syrup',
          price: '$7.50',
          image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80',
        },
        {
          name: 'Peach Danish',
          description: 'Seasonal stone fruit, cream cheese, pastry',
          price: '$6.00',
          image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500&q=80',
        },
      ],
    },
  },

  gallery: {
    overline: '04 — Gallery',
    headline: 'Made with care.',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&q=85',
        alt: 'Coffee preparation',
        size: 'tall',
      },
      {
        src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=700&q=85',
        alt: 'Café interior',
        size: 'wide',
      },
      {
        src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700&q=85',
        alt: 'Fresh bread',
        size: 'square',
      },
      {
        src: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=700&q=85',
        alt: 'Morning pastries',
        size: 'square',
      },
      {
        src: 'https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=700&q=85',
        alt: 'Espresso shot',
        size: 'tall',
      },
      {
        src: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&q=85',
        alt: 'Seasonal cake',
        size: 'wide',
      },
      {
        src: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=700&q=85',
        alt: 'Artisan bread',
        size: 'square',
      },
      {
        src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=700&q=85',
        alt: 'Barista at work',
        size: 'square',
      },
      {
        src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=700&q=85',
        alt: 'Café ambiance',
        size: 'wide',
      },
    ],
  },

  location: {
    overline: '05 — Find Us',
    headline: 'Come visit.',
    address: '42 Ember Lane, Williamsburg',
    city: 'Brooklyn, NY 11211',
    phone: '+1 (718) 555-0192',
    email: 'hello@maisoncafe.com',
    hours: [
      { day: 'Monday – Friday', time: '7:00 AM – 6:00 PM' },
      { day: 'Saturday', time: '8:00 AM – 7:00 PM' },
      { day: 'Sunday', time: '8:00 AM – 5:00 PM' },
    ],
    // Replace with your own Google Maps embed URL
    mapSrc:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3025.2456073882847!2d-73.95437732357787!3d40.71427723694444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25800de5c6b2b%3A0x7dc0d5a4f15aca8d!2sWilliamsburg%2C+Brooklyn%2C+NY!5e0!3m2!1sen!2sus!4v1718000000000!5m2!1sen!2sus',
    ctaLabel: 'Reserve a Table',
    ctaHref: 'mailto:hello@maisoncafe.com?subject=Reservation Request',
  },

  footer: {
    tagline: 'Crafted Daily. Served Fresh.',
    newsletter: {
      headline: 'Stay in the loop.',
      subtext: 'Seasonal menus, new arrivals, and café news — sent occasionally, never spammy.',
      placeholder: 'your@email.com',
      cta: 'Subscribe',
    },
    social: [
      { name: 'Instagram', href: '#', handle: '@maisoncafe' },
      { name: 'TikTok', href: '#', handle: '@maisoncafe' },
      { name: 'Twitter', href: '#', handle: '@maisoncafe' },
    ],
    nav: {
      Menu: ['Drinks', 'Pastries', 'Artisan Bread', 'Seasonal Specials'],
      Visit: ['Location & Hours', 'Reservations', 'Private Events', 'Wholesale'],
      About: ['Our Story', 'Our Team', 'Press', 'Careers'],
    },
    legal: '© 2024 Maison Café. All rights reserved.',
  },
}
