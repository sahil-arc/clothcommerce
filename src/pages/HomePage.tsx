const HomePage = () => (
  <section className="space-y-8">
    <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-soft shadow-stone-300/40 sm:p-10">
      <div className="space-y-6">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Clothing, reimagined</p>
          <h1 className="mt-3 text-3xl font-semibold text-stone-900 sm:text-4xl">Elevated wardrobe essentials for modern living.</h1>
        </div>

        <p className="max-w-2xl text-stone-600">
          Discover premium tailoring, refined layers, and statement pieces designed to move effortlessly from day to evening.
        </p>

        <div className="flex flex-wrap gap-3">
          <a className="rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-stone-950 transition hover:bg-teal-700" href="#">
            Shop best sellers
          </a>
          <a className="rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-700 transition hover:border-teal-500 hover:text-stone-900" href="#">
            Explore collections
          </a>
        </div>
      </div>
    </div>

    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-[1.75rem] border border-stone-200 bg-[#fcfbf7]/80 p-5">
        <h2 className="text-lg font-semibold text-stone-900">Tailored layers</h2>
        <p className="mt-2 text-sm text-stone-500">Precision-cut staples designed for effortless structure and comfort.</p>
      </div>

      <div className="rounded-[1.75rem] border border-stone-200 bg-[#fcfbf7]/80 p-5">
        <h2 className="text-lg font-semibold text-stone-900">The edit</h2>
        <p className="mt-2 text-sm text-stone-500">Curated pieces that balance statement detailing with discreet luxury.</p>
      </div>

      <div className="rounded-[1.75rem] border border-stone-200 bg-[#fcfbf7]/80 p-5">
        <h2 className="text-lg font-semibold text-stone-900">Customer care</h2>
        <p className="mt-2 text-sm text-stone-500">Fast support, seamless returns, and a polished shopping experience.</p>
      </div>
    </div>
  </section>
)

export default HomePage
