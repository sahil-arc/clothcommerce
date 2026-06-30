import { Outlet } from 'react-router-dom'

const DashboardLayout = () => (
  <div className="min-h-screen bg-[#fcfbf7] text-stone-900">
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[250px_1fr]">
      <aside className="rounded-3xl border border-stone-200 bg-white/86 p-6">
        <p className="text-sm uppercase tracking-[0.3em] text-teal-700">Dashboard</p>
      </aside>
      <div className="space-y-6">
        <Outlet />
      </div>
    </div>
  </div>
)

export default DashboardLayout
