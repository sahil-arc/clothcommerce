const Sidebar = () => (
  <aside className="hidden w-72 shrink-0 rounded-3xl border border-stone-200 bg-white/86 p-6 lg:block">
    <div className="space-y-5">
      <p className="text-sm uppercase tracking-[0.3em] text-teal-700">Filters</p>
      <div className="space-y-3 rounded-3xl border border-stone-200 bg-stone-50 p-4">
        <p className="text-sm font-semibold text-stone-900">Category</p>
        <ul className="space-y-2 text-sm text-stone-600">
          <li>New Arrivals</li>
          <li>Men</li>
          <li>Women</li>
          <li>Accessories</li>
        </ul>
      </div>
    </div>
  </aside>
)

export default Sidebar
