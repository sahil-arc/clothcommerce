import { Link } from 'react-router-dom'
import { placeholderImages } from '../../data/placeholderImages'

const CollectionCard = ({ title, description, accent }) => (
  <Link to="/products" className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-stone-200 bg-white/86 p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-teal-500 sm:p-6">
    <div className="aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-stone-100 via-white to-stone-100">
      <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={placeholderImages.editorial} alt="" loading="lazy" />
    </div>
    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.28em] text-teal-700">{accent}</p>
    <h3 className="mt-2 text-xl font-semibold leading-tight text-stone-900 sm:text-2xl">{title}</h3>
    <p className="mt-3 text-sm leading-7 text-stone-500">{description}</p>
  </Link>
)

export default CollectionCard
