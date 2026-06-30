const CouponBox = () => (
  <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-5 shadow-soft sm:p-6">
    <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Apply coupon</p>
    <div className="mt-4 flex flex-col gap-3 sm:flex-row">
      <input className="min-w-0 flex-1 rounded-full border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20" placeholder="Coupon code" aria-label="Coupon code" />
      <button className="rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-stone-950 transition hover:bg-teal-700">Apply</button>
    </div>
  </div>
)

export default CouponBox
