import { Link } from 'react-router-dom'
import { placeholderImages } from '../../data/placeholderImages'

const Banner = () => (
  <section className="overflow-hidden rounded-[2.5rem] border border-stone-200 bg-[linear-gradient(135deg,_#f8f5ee_0%,_#efe6d8_100%)] p-8 shadow-[0_24px_70px_rgba(15,23,42,0.06)]">
    <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-center">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-teal-700">The flawless edit</p>
        <h2 className="mt-3 text-4xl font-semibold text-stone-900">Everything you need for the new season.</h2>
        <p className="mt-4 max-w-xl text-base leading-8 text-stone-600">Explore exclusive new arrivals with premium styling and elevated details for every wardrobe.</p>
      </div>
      <div className="rounded-[2rem] border border-stone-200 bg-white/80 p-6 text-center shadow-sm">
        <div className="mx-auto mb-6 h-44 w-full overflow-hidden rounded-[1.75rem] bg-[linear-gradient(135deg,_#f3ede3_0%,_#e8dfd1_100%)]">
          <img className="h-full w-full object-cover" src={placeholderImages.editorial} alt="" loading="lazy" />
        </div>
        <Link to="/collections" className="inline-flex rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20">
          Shop the collection
        </Link>
      </div>
    </div>
  </section>
)

export default Banner
