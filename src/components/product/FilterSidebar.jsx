const FilterSidebar = () => (
  <aside className="hidden w-72 shrink-0 space-y-5 rounded-[2rem] border border-stone-200 bg-white/80 p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)] xl:block">
    <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Filters</p>
    <div className="space-y-4 rounded-[1.75rem] border border-stone-200 bg-stone-50 p-4">
      <p className="text-sm font-semibold text-stone-900">Price</p>
      <p className="text-sm text-stone-600">$50 - $250</p>
    </div>
    <div className="space-y-4 rounded-[1.75rem] border border-stone-200 bg-stone-50 p-4">
      <p className="text-sm font-semibold text-stone-900">Category</p>
      <p className="text-sm text-stone-600">Tailored, essentials, accessories</p>
    </div>
  </aside>
)

export default FilterSidebar
