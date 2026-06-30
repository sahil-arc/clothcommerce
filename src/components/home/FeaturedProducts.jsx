import { placeholderImages } from '../../data/placeholderImages'

const FeaturedProducts = () => (
  <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
    {[
      { title: 'Luxe Sneaker', price: '$129', label: 'New arrival' },
      { title: 'Tailored Jacket', price: '$219', label: 'Best seller' },
      { title: 'Everyday Tote', price: '$79', label: 'Featured' },
      { title: 'Modern Sunglasses', price: '$89', label: 'Trending' },
    ].map((product) => (
      <article key={product.title} className="group overflow-hidden rounded-[2rem] border border-stone-200 bg-white/86 transition hover:-translate-y-1 hover:border-teal-500">
        <div className="h-72 overflow-hidden bg-stone-100">
          <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={placeholderImages.product} alt="" loading="lazy" />
        </div>
        <div className="space-y-3 p-5">
          <span className="inline-flex rounded-full bg-stone-100 px-3 py-1 text-xs uppercase tracking-[0.3em] text-stone-500">{product.label}</span>
          <h3 className="text-lg font-semibold text-stone-900">{product.title}</h3>
          <p className="text-sm text-stone-500">Minimal styling with premium materials.</p>
          <div className="flex items-center justify-between pt-4">
            <span className="text-xl font-semibold text-stone-900">{product.price}</span>
            <button className="rounded-full bg-teal-600 px-4 py-2 text-sm font-semibold text-stone-950 transition hover:bg-teal-700">
              Add
            </button>
          </div>
        </div>
      </article>
    ))}
  </section>
)

export default FeaturedProducts
