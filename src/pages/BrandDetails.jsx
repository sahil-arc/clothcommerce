import PageHeader from '../components/common/PageHeader'
import { brands } from '../data/mockData'

const BrandDetails = () => {
  const brand = brands[0]

  return (
    <div className="space-y-8 sm:space-y-10">
      <PageHeader title={brand.name} breadcrumb="Home / Brands / Details" subtitle={brand.description} />
      <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-8 shadow-soft sm:p-10">
        <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Brand story</p>
        <p className="mt-4 text-sm leading-8 text-stone-500">This brand page is designed to showcase product identity, values, and editorial context. It can be extended with campaign imagery, featured products, and brand-specific storytelling.</p>
      </div>
    </div>
  )
}

export default BrandDetails
