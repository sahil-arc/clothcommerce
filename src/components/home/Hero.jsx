import { Link } from 'react-router-dom'
import Button from '../common/Button'
import { placeholderImages } from '../../data/placeholderImages'

const featureItems = [
  { label: 'Free shipping', value: 'Orders over $75' },
  { label: 'Easy returns', value: '30-day returns' },
  { label: 'Premium support', value: '24/7 assistance' },
]

const Hero = () => (
  <section className="relative overflow-hidden rounded-[2.5rem] border border-stone-200 bg-white/80 px-6 py-10 shadow-[0_20px_60px_rgba(15,23,42,0.05)] backdrop-blur sm:px-10 sm:py-14">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(15,118,110,0.12),_transparent_35%)]" />
    <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.9fr] lg:items-center">
      <div className="max-w-2xl space-y-6">
        <p className="text-sm uppercase tracking-[0.4em] text-teal-700">Premium collection</p>
        <h1 className="text-5xl font-semibold tracking-tight text-stone-900 sm:text-6xl">Refined essentials for every wardrobe.</h1>
        <p className="max-w-xl text-base leading-8 text-stone-600">Experience refined design, effortless performance, and elevated styling in a premium commerce storefront.</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/collections"><Button as="span">Shop collection</Button></Link>
          <Link to="/products" className="rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition hover:-translate-y-0.5 hover:border-teal-600 hover:text-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500/20">
            View all products
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {featureItems.map((item) => (
            <div key={item.label} className="soft-card p-4 text-center">
              <p className="text-[11px] uppercase tracking-[0.3em] text-stone-500">{item.label}</p>
              <p className="mt-2 text-sm font-semibold text-stone-900">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative grid gap-5">
        <div className="relative overflow-hidden rounded-[2rem] border border-stone-200 bg-stone-50 p-5 shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
          <div className="relative h-72 overflow-hidden rounded-[1.75rem] bg-[linear-gradient(135deg,_#f8f5ee_0%,_#efe6d8_100%)]">
            <img className="h-full w-full object-cover transition duration-700 group-hover:scale-105" src={placeholderImages.hero} alt="Editorial fashion styling" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/20 to-transparent" />
          </div>
          <div className="absolute -left-6 top-8 rounded-full border border-teal-600/10 bg-white/80 px-4 py-2 text-sm text-teal-700 shadow-sm backdrop-blur">
            Editor's pick
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {['New arrival', 'Limited edit'].map((item) => (
            <div key={item} className="group relative overflow-hidden rounded-[2rem] border border-stone-200 bg-white/70 p-5 shadow-[0_16px_40px_rgba(15,23,42,0.05)] transition hover:-translate-y-1">
              <div className="h-40 overflow-hidden rounded-[1.75rem] bg-[linear-gradient(135deg,_#f3ede3_0%,_#e8dfd1_100%)]">
                <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={placeholderImages.accessory} alt="" loading="lazy" />
              </div>
              <div className="mt-4 text-[11px] uppercase tracking-[0.35em] text-stone-500">{item}</div>
              <div className="mt-3 text-lg font-semibold text-stone-900">Seasonal essentials</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default Hero
