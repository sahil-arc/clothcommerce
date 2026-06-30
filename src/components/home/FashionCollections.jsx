import { Link } from 'react-router-dom'
import { placeholderImages } from '../../data/placeholderImages'

const FashionCollections = () => (
  <section className="space-y-10">
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Fashion collections</p>
      <h2 className="mt-4 text-4xl font-semibold text-stone-900 sm:text-5xl">Editorial collections crafted for modern style</h2>
      <p className="mt-4 text-base leading-7 text-stone-600">Explore product stories arranged with bold composition, elevated image treatments, and premium editorial spacing.</p>
    </div>

    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] xl:gap-8">
      <div className="group relative overflow-hidden rounded-[2.5rem] border border-stone-200 bg-white/80 shadow-[0_24px_70px_rgba(15,23,42,0.08)] transition hover:-translate-y-1">
        <div className="h-[520px] bg-[linear-gradient(135deg,_#f6efe3_0%,_#e9dfd1_100%)]">
          <img className="h-full w-full object-cover transition duration-700 group-hover:scale-105" src={placeholderImages.editorial} alt="" loading="lazy" />
        </div>
        <div className="absolute inset-x-0 bottom-0 rounded-b-[2.5rem] bg-gradient-to-t from-white/95 via-white/70 to-transparent p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700">New season</p>
          <h3 className="mt-4 text-3xl font-semibold text-stone-900">The editorial edit</h3>
          <p className="mt-4 max-w-xl text-sm leading-7 text-stone-600">A modern assortment with compelling proportions, elevated textures, and iconic silhouettes.</p>
          <Link to="/collections" className="mt-8 inline-flex rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20">
            View collection
          </Link>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="group overflow-hidden rounded-[2rem] border border-stone-200 bg-white/80 shadow-[0_16px_40px_rgba(15,23,42,0.05)] transition hover:-translate-y-1">
          <div className="h-64 bg-[linear-gradient(135deg,_#efe6d8_0%,_#f8f5ee_100%)]">
            <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={placeholderImages.product} alt="" loading="lazy" />
          </div>
          <div className="p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Tailored style</p>
            <h3 className="mt-4 text-2xl font-semibold text-stone-900">Minimal tailoring</h3>
            <p className="mt-3 text-sm leading-6 text-stone-600">Thoughtful details and everyday versatility in every piece.</p>
          </div>
        </div>
        <div className="group overflow-hidden rounded-[2rem] border border-stone-200 bg-white/80 shadow-[0_16px_40px_rgba(15,23,42,0.05)] transition hover:-translate-y-1">
          <div className="h-64 bg-[linear-gradient(135deg,_#f8f5ee_0%,_#e8dfd1_100%)]">
            <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={placeholderImages.accessory} alt="" loading="lazy" />
          </div>
          <div className="p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Seasonal drop</p>
            <h3 className="mt-4 text-2xl font-semibold text-stone-900">Bold essentials</h3>
            <p className="mt-3 text-sm leading-6 text-stone-600">A fresh edit of standout pieces designed to feel modern and effortless.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default FashionCollections
