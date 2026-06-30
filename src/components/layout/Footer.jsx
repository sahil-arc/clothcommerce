import { Link } from 'react-router-dom'

const socialLinks = [
  { label: 'Instagram', href: '#' },
  { label: 'Pinterest', href: '#' },
  { label: 'TikTok', href: '#' },
]

const Footer = () => (
  <footer className="border-t border-stone-200 bg-white/80 py-16 text-stone-600 backdrop-blur">
    <div className="mx-auto grid max-w-[1320px] gap-8 px-5 sm:px-6 md:grid-cols-4 lg:px-16 xl:px-20">
      <div className="space-y-4">
        <p className="text-xl font-semibold text-stone-900">Cloth Commerce</p>
        <p className="text-sm text-stone-600">Modern commerce experience designed for calm luxury and effortless discovery.</p>
      </div>

      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Quick Links</p>
        <Link className="block text-sm text-stone-600 transition hover:text-teal-700" to="/products">Products</Link>
        <Link className="block text-sm text-stone-600 transition hover:text-teal-700" to="/about">About</Link>
        <Link className="block text-sm text-stone-600 transition hover:text-teal-700" to="/contact">Contact</Link>
      </div>

      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Categories</p>
        <Link className="block text-sm text-stone-600 transition hover:text-teal-700" to="/products">Apparel</Link>
        <Link className="block text-sm text-stone-600 transition hover:text-teal-700" to="/products">Shoes</Link>
        <Link className="block text-sm text-stone-600 transition hover:text-teal-700" to="/products">Accessories</Link>
      </div>

      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Newsletter</p>
        <p className="text-sm text-stone-600">Receive the latest drops and editorial notes straight to your inbox.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input className="min-w-0 flex-1 rounded-full border border-stone-300 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20" placeholder="Email address" aria-label="Email address" />
          <button className="rounded-full bg-stone-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-stone-800">Subscribe</button>
        </div>
        <div className="flex items-center gap-3">
          {socialLinks.map((social) => (
            <a key={social.label} href={social.href} className="text-sm text-stone-600 transition hover:text-teal-700">
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </div>

    <div className="mt-12 border-t border-stone-200 pt-6 text-center text-sm text-stone-500">
      © 2026 Cloth Commerce. All rights reserved.
    </div>
  </footer>
)

export default Footer
