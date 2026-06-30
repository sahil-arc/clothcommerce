import PageHeader from '../components/common/PageHeader'

const Orders = () => (
  <div className="space-y-10">
    <PageHeader title="Your orders" breadcrumb="Home / Orders" />
    <div className="grid gap-6">
      {[1, 2].map((order) => (
        <div key={order} className="rounded-3xl border border-stone-200 bg-white/86 p-6">
          <p className="text-sm text-stone-500">Order #{1000 + order}</p>
          <p className="mt-3 text-stone-900">Summary and status details will appear here.</p>
        </div>
      ))}
    </div>
  </div>
)

export default Orders
