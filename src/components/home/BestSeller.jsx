import { Link } from 'react-router-dom'
import { placeholderImages } from '../../data/placeholderImages'

const BestSeller = () => (
  <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
    <div className="group overflow-hidden rounded-[2.5rem] border border-stone-200 bg-white/80 shadow-[0_24px_70px_rgba(15,23,42,0.08)] transition hover:-translate-y-1">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <div className="bg-[linear-gradient(135deg,_#f3ede3_0%,_#e7ddd0_100%)] p-8">
          <div className="h-full min-h-72 overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_top_left,_rgba(15,118,110,0.16),_transparent_28%),linear-gradient(135deg,_#fcfbf7_0%,_#efe6d8_100%)]">
            <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={placeholderImages.detail} alt="" loading="lazy" />
          </div>
        </div>
        <div className="p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Best seller</p>
          <h2 className="mt-4 text-4xl font-semibold text-stone-900">The essential statement piece</h2>
          <p className="mt-4 max-w-xl text-base leading-8 text-stone-600">A modern favorite with premium craftsmanship and timeless silhouette designed to elevate every outfit.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/products" className="rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20">
              Shop now
            </Link>
            <Link to="/products/aurora-tailored-coat" className="rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-700 transition hover:-translate-y-0.5 hover:border-teal-600 hover:text-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500/20">
              View details
            </Link>
          </div>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      {[
        { label: 'Classic fits', description: 'Designed for daily wear with premium comfort.' },
        { label: 'Bestseller status', description: 'Top-rated by customers for quality and style.' },
      ].map((item) => (
        <div key={item.label} className="soft-card p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-stone-500">{item.label}</p>
          <p className="mt-3 text-lg font-semibold text-stone-900">{item.description}</p>
        </div>
      ))}
    </div>
  </section>
)

export default BestSeller
