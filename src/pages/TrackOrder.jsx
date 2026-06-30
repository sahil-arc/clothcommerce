import PageHeader from '../components/common/PageHeader'
import { orders } from '../data/mockData'

const TrackOrder = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Track your order" breadcrumb="Home / Orders / Track" subtitle="Stay informed with progress updates and delivery milestones." />
    <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-8 shadow-soft sm:p-10">
      {orders.map((order) => (
        <div key={order.id} className="rounded-[1.75rem] border border-stone-200 bg-stone-50 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-teal-700">{order.id}</p>
              <h2 className="mt-2 text-2xl font-semibold text-stone-900">{order.status}</h2>
            </div>
            <p className="text-sm text-stone-500">{order.date}</p>
          </div>
          <p className="mt-4 text-sm leading-7 text-stone-500">Estimated delivery window is 2-4 business days. You’ll receive real-time updates as the package progresses.</p>
          <p className="mt-5 text-lg font-semibold text-stone-900">Total ${order.total}</p>
        </div>
      ))}
    </div>
  </div>
)

export default TrackOrder
