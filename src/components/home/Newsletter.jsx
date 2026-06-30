const Newsletter = () => (
  <section className="overflow-hidden rounded-[2.5rem] border border-stone-200 bg-white/80 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Stay connected</p>
        <h2 className="mt-3 text-3xl font-semibold text-stone-900">Receive new collection drops first</h2>
        <p className="mt-4 max-w-xl text-base leading-8 text-stone-600">Join the list for early access to exclusive launches, offers, and edition releases.</p>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row">
        <input className="min-w-0 flex-1 rounded-full border border-stone-300 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20" placeholder="Enter your email" aria-label="Email address" />
        <button type="button" disabled className="rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-70">
          Subscribe
        </button>
      </div>
    </div>
  </section>
)

export default Newsletter
