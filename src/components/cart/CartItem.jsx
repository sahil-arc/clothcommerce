const CartItem = () => (
  <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-5 shadow-soft sm:p-6">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="h-24 w-full rounded-[1.75rem] bg-gradient-to-br from-stone-100 via-white to-stone-100 sm:w-24" />
      <div className="flex-1">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-lg font-semibold text-stone-900">Luxury jacket</p>
            <p className="mt-1 text-sm text-stone-500">Black / M / Premium finish</p>
          </div>
          <p className="text-base font-semibold text-stone-900">$189</p>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-stone-600">
          <button className="rounded-full border border-stone-200 px-3 py-1.5 transition hover:border-teal-500">-</button>
          <span className="rounded-full bg-stone-100 px-3 py-1.5">1</span>
          <button className="rounded-full border border-stone-200 px-3 py-1.5 transition hover:border-teal-500">+</button>
          <button className="rounded-full px-3 py-1.5 text-stone-500 transition hover:text-stone-900">Remove</button>
        </div>
      </div>
    </div>
  </div>
)

export default CartItem
