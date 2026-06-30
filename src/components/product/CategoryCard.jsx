import { Link } from 'react-router-dom'
import { placeholderImages } from '../../data/placeholderImages'

const CategoryCard = ({ name, description, image }) => (
  <Link to="/products" className="group flex h-full flex-col rounded-[2rem] border border-stone-200 bg-white/86 p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-teal-500 sm:p-6">
    <div className="aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-stone-100 via-white to-stone-100">
      <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={placeholderImages.detail} alt="" loading="lazy" />
    </div>
    <div className="mt-5 flex flex-1 flex-col">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-700">{image}</p>
      <h3 className="mt-2 text-xl font-semibold leading-tight text-stone-900">{name}</h3>
      <p className="mt-2 text-sm leading-7 text-stone-500">{description}</p>
    </div>
  </Link>
)

export default CategoryCard
