import PageHeader from '../components/common/PageHeader'
import { coupons } from '../data/mockData'

const Offers = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Offers and coupons" breadcrumb="Home / Offers" subtitle="Unlock savings on new drops, essential layers, and curated bundles." />
    <div className="grid gap-6 md:grid-cols-2">
      {coupons.map((coupon) => (
        <div key={coupon.id} className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700">{coupon.code}</p>
          <h2 className="mt-3 text-2xl font-semibold text-stone-900">{coupon.title}</h2>
          <p className="mt-3 text-sm leading-7 text-stone-500">{coupon.detail}</p>
        </div>
      ))}
    </div>
  </div>
)

export default Offers
