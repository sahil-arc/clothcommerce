const TrendSection = () => (
  <section className="space-y-10">
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Fashion trend</p>
      <h2 className="mt-4 text-4xl font-semibold text-stone-900 sm:text-5xl">Trending now in elevated fashion</h2>
      <p className="mt-4 text-base leading-7 text-stone-600">Bold editorial expressions, offset compositions, and curated styling that speak to modern wardrobes.</p>
    </div>

    <div className="grid gap-6 lg:grid-cols-3 lg:grid-rows-[0.9fr_1.1fr]">
      <div className="order-2 group overflow-hidden rounded-[2.5rem] border border-stone-200 bg-white/80 transition hover:-translate-y-1 lg:order-1 lg:row-span-2">
        <div className="h-[560px] bg-[linear-gradient(135deg,_#efe6d8_0%,_#f8f5ee_100%)]" aria-hidden="true" />
        <div className="p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Editorial styling</p>
          <h3 className="mt-5 text-3xl font-semibold text-stone-900">Modern layering</h3>
          <p className="mt-4 text-sm leading-7 text-stone-600">An elevated leaning with thoughtful textural contrast and premium finishing touches.</p>
        </div>
      </div>
      <div className="order-1 group overflow-hidden rounded-[2rem] border border-stone-200 bg-white/80 transition hover:-translate-y-1 lg:order-2">
        <div className="h-72 bg-[linear-gradient(135deg,_#f8f5ee_0%,_#e8dfd1_100%)]" aria-hidden="true" />
        <div className="p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Spotlight</p>
          <h3 className="mt-4 text-2xl font-semibold text-stone-900">Sculptural silhouettes</h3>
        </div>
      </div>
      <div className="order-3 group overflow-hidden rounded-[2rem] border border-stone-200 bg-white/80 transition hover:-translate-y-1 lg:order-3">
        <div className="h-72 bg-[linear-gradient(135deg,_#efe6d8_0%,_#f6efe3_100%)]" aria-hidden="true" />
        <div className="p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Details</p>
          <h3 className="mt-4 text-2xl font-semibold text-stone-900">Craft and texture</h3>
        </div>
      </div>
    </div>
  </section>
)

export default TrendSection
