import PageHeader from '../components/common/PageHeader'

const Shipping = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Shipping information" breadcrumb="Home / Shipping" subtitle="Everything you need to know about delivery, timing, and fees." />
    <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-8 text-sm leading-8 text-stone-500 shadow-soft">
      <p>Free standard shipping is available on orders over $75. Express delivery options are available at checkout based on your location and selected items.</p>
    </div>
  </div>
)

export default Shipping
