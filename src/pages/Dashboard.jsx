import PageHeader from '../components/common/PageHeader'
import { notifications, orders, addresses } from '../data/mockData'

const Dashboard = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Customer dashboard" breadcrumb="Home / Dashboard" subtitle="A calm, unified view of your account and recent activity." />
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <section className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Recent orders</p>
          <div className="mt-4 space-y-3">
            {orders.map((order) => (
              <div key={order.id} className="flex items-center justify-between rounded-[1.5rem] border border-stone-200 bg-stone-50 px-4 py-4">
                <div>
                  <p className="font-semibold text-stone-900">{order.id}</p>
                  <p className="text-sm text-stone-500">{order.date}</p>
                </div>
                <p className="text-sm text-stone-600">{order.status}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="space-y-6">
        <section className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Addresses</p>
          <div className="mt-4 space-y-3">
            {addresses.map((address) => (
              <div key={address.id} className="rounded-[1.5rem] border border-stone-200 bg-stone-50 p-4 text-sm text-stone-500">
                <p className="font-semibold text-stone-900">{address.label}</p>
                <p className="mt-2">{address.name}</p>
                <p>{address.line1}</p>
                <p>{address.city}, {address.state} {address.postal}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Notifications</p>
          <div className="mt-4 space-y-3">
            {notifications.map((item) => (
              <div key={item.id} className="rounded-[1.5rem] border border-stone-200 bg-stone-50 p-4">
                <p className="font-semibold text-stone-900">{item.title}</p>
                <p className="mt-2 text-sm text-stone-500">{item.detail}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.25em] text-stone-500">{item.time}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  </div>
)

export default Dashboard
