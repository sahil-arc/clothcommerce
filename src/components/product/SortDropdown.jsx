const SortDropdown = () => (
  <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-4 shadow-soft">
    <label className="text-sm font-medium text-stone-700">
      Sort by
      <select className="mt-2 w-full rounded-3xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20">
        <option>Best Seller</option>
        <option>Newest</option>
        <option>Price: low to high</option>
      </select>
    </label>
  </div>
)

export default SortDropdown
