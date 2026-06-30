const brandLogos = ['Brand', 'Studio', 'Label', 'House', 'House', 'Creative']

const BrandLogos = () => (
  <section className="space-y-8">
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Trusted by brands</p>
      <h2 className="mt-4 text-4xl font-semibold text-stone-900 sm:text-5xl">Fashion brands that trust our expertise</h2>
    </div>

    <div className="flex flex-wrap items-center justify-center gap-6 px-4 sm:px-0">
      {brandLogos.map((logo) => (
        <div key={logo} className="flex h-14 min-w-[110px] items-center justify-center rounded-full border border-stone-200 bg-white/80 px-5 text-sm font-semibold text-stone-600 shadow-sm transition hover:border-teal-600 hover:text-teal-700">
          {logo}
        </div>
      ))}
    </div>
  </section>
)

export default BrandLogos
