export const products = [
  {
    id: 'aurora-tailored-coat',
    name: 'Aurora Tailored Coat',
    price: 189,
    originalPrice: 240,
    brand: 'Atelier',
    category: 'Outerwear',
    badge: 'New',
    rating: 4.8,
    reviews: 128,
    colors: ['Black', 'Ivory'],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'A sculpted coat built for elevated everyday dressing.',
    tags: ['Limited drop', 'Water-resistant'],
  },
  {
    id: 'lumen-overshirt',
    name: 'Lumen Overshirt',
    price: 112,
    originalPrice: 140,
    brand: 'Noir',
    category: 'Layering',
    badge: 'Best Seller',
    rating: 4.7,
    reviews: 84,
    colors: ['Stone', 'Midnight'],
    sizes: ['S', 'M', 'L'],
    description: 'Soft structure with tailored drape for polished movement.',
    tags: ['Soft-touch', 'Easy care'],
  },
  {
    id: 'solstice-bag',
    name: 'Solstice Structured Bag',
    price: 158,
    originalPrice: 198,
    brand: 'Aurelia',
    category: 'Accessories',
    badge: 'Editors Choice',
    rating: 4.9,
    reviews: 63,
    colors: ['Cocoa', 'Pearl'],
    sizes: ['One size'],
    description: 'A sculptural carryall tailored for work and weekends.',
    tags: ['Signature', 'Premium finish'],
  },
  {
    id: 'mira-trouser',
    name: 'Mira Wide-Leg Trouser',
    price: 96,
    originalPrice: 120,
    brand: 'Haven',
    category: 'Trousers',
    badge: 'Trending',
    rating: 4.6,
    reviews: 74,
    colors: ['Sage', 'Graphite'],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Fluid lines and a clean finish for modern wardrobes.',
    tags: ['Relaxed fit', 'Italian wool'],
  },
]

export const categories = [
  { id: 'outerwear', name: 'Outerwear', description: 'Tailored layers for every season.', image: 'Outerwear' },
  { id: 'essentials', name: 'Everyday Essentials', description: 'Easy pieces with premium finish.', image: 'Essentials' },
  { id: 'accessories', name: 'Accessories', description: 'Refined details in polished materials.', image: 'Accessories' },
  { id: 'footwear', name: 'Footwear', description: 'Elevated silhouettes with all-day comfort.', image: 'Footwear' },
]

export const collections = [
  { id: 'city-edit', name: 'City Edit', description: 'Sculptural staples for polished movement.', accent: 'Tailored silhouettes' },
  { id: 'evening-shift', name: 'Evening Shift', description: 'Elevated dressing for late hours and special moments.', accent: 'After-dark styling' },
  { id: 'travel-essentials', name: 'Travel Essentials', description: 'Lightweight pieces made for effortless movement.', accent: 'Modern carry' },
]

export const brands = [
  { id: 'atelier', name: 'Atelier', description: 'Quiet luxury with precise tailoring.' },
  { id: 'aurelia', name: 'Aurelia', description: 'Elegant accessories for modern routines.' },
  { id: 'haven', name: 'Haven', description: 'Minimal staples rooted in comfort.' },
]

export const reviews = [
  { id: 1, name: 'Mina', title: 'Impeccable fit', text: 'The finish and drape feel elevated from the first wear.', rating: 5 },
  { id: 2, name: 'Jordan', title: 'Worth every detail', text: 'The structure is refined and the delivery felt effortless.', rating: 5 },
]

export const orders = [
  { id: 'ORD-1042', status: 'Delivered', date: 'June 18, 2026', total: 174 },
  { id: 'ORD-1038', status: 'In transit', date: 'June 24, 2026', total: 248 },
]

export const blogPosts = [
  { id: 'how-to-style', title: 'How to style a capsule wardrobe', excerpt: 'A practical guide for building a premium everyday edit.', category: 'Style' },
  { id: 'summer-layering', title: 'Lightweight layers for warm weather', excerpt: 'A refined approach to transitional dressing.', category: 'Editorial' },
]

export const faqs = [
  { id: 1, question: 'How quickly do you ship?', answer: 'Most orders leave our studio within 24 hours and arrive in 2-4 business days.' },
  { id: 2, question: 'Do you offer exchanges?', answer: 'Yes, exchanges are available for unused items within 30 days of delivery.' },
]

export const notifications = [
  { id: 1, title: 'Your order is on the way', detail: 'Tracking details will arrive shortly.', time: '10 mins ago' },
  { id: 2, title: 'New arrivals are live', detail: 'Explore the latest capsule pieces.', time: '1 day ago' },
]

export const coupons = [
  { id: 1, code: 'PREMIUM10', title: '10% off your first order', detail: 'Applies to full-price items.' },
  { id: 2, code: 'FREESHIP', title: 'Free shipping threshold', detail: 'Valid on orders over $150.' },
]

export const addresses = [
  { id: 1, label: 'Home', name: 'Avery Morgan', line1: '24 Harbor Lane', city: 'New York', state: 'NY', postal: '10011' },
  { id: 2, label: 'Work', name: 'Avery Morgan', line1: '88 Mercer Street', city: 'New York', state: 'NY', postal: '10012' },
]

export const popularSearches = ['Tailored coat', 'Wool trousers', 'Weekend bag', 'Minimal sneakers']
