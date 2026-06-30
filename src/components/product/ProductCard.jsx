import { placeholderImages } from '../../data/placeholderImages'

const ProductCard = ({ title = 'Product Name', price = '$99', imageAlt = 'Product image' }) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-stone-200 bg-white/86 p-4 shadow-[0_16px_40px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_24px_70px_rgba(15,23,42,0.09)] sm:p-5">
    <div className="aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-[linear-gradient(135deg,_#f3ede3_0%,_#e8dfd1_100%)]" aria-label={imageAlt}>
      <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={placeholderImages.product} alt={imageAlt} loading="lazy" />
    </div>
    <div className="mt-4 flex flex-1 flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 text-base font-semibold leading-6 text-stone-900 sm:text-lg">{title}</h3>
        <span className="shrink-0 rounded-full bg-stone-100 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-stone-600">New</span>
      </div>
      <p className="text-sm leading-6 text-stone-600">Refined essentials crafted for daily wear.</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-2">
        <p className="text-base font-semibold text-stone-900">{price}</p>
        <button className="shrink-0 rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500/25">Add</button>
      </div>
    </div>
  </article>
)

export default ProductCard
