import PageHeader from '../components/common/PageHeader'
import { brands } from '../data/mockData'

const Brands = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Brands" breadcrumb="Home / Brands" subtitle="Explore the labels shaping the modern wardrobe." />
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {brands.map((brand) => (
        <div key={brand.id} className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Featured label</p>
          <h2 className="mt-3 text-2xl font-semibold text-stone-900">{brand.name}</h2>
          <p className="mt-3 text-sm leading-7 text-stone-500">{brand.description}</p>
        </div>
      ))}
    </div>
  </div>
)

export default Brands
