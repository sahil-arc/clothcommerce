import PageHeader from '../components/common/PageHeader'

const RefundPolicy = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Refund policy" breadcrumb="Home / Returns" subtitle="Clear expectations for returns, exchanges, and refund requests." />
    <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-8 text-sm leading-8 text-stone-500 shadow-soft">
      <p>Unused items in original condition may be returned within 30 days of delivery. Refunds are issued to the original payment method once the return is inspected and approved.</p>
    </div>
  </div>
)

export default RefundPolicy
