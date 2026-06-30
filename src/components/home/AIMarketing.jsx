const AIMarketing = () => (
  <section className="overflow-hidden rounded-[2.5rem] border border-stone-200 bg-white/80 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
    <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <div className="space-y-6">
        <p className="text-sm uppercase tracking-[0.35em] text-teal-700">AI marketing</p>
        <h2 className="text-4xl font-semibold text-stone-900 sm:text-5xl">Smart insights for better conversions</h2>
        <p className="max-w-2xl text-base leading-8 text-stone-600">Elevate campaigns with intelligent audience signals, premium layouts, and visual narratives built to convert.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { label: 'Engagement', value: '82%' },
            { label: 'Revenue lift', value: '24%' },
          ].map((item) => (
            <div key={item.label} className="soft-card p-6 text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-stone-500">{item.label}</p>
              <p className="mt-3 text-3xl font-semibold text-stone-900">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[2rem] border border-stone-200 bg-stone-50 p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)]">
        <div className="h-[520px] rounded-[1.75rem] bg-[linear-gradient(135deg,_#f8f5ee_0%,_#efe6d8_100%)]" aria-hidden="true" />
        <div className="absolute -right-10 top-10 hidden h-20 w-20 rounded-full bg-teal-100/70 blur-3xl lg:block" />
        <div className="absolute left-6 top-8 rounded-full bg-white/80 px-4 py-3 text-sm text-teal-700 shadow-sm backdrop-blur">Live data</div>
      </div>
    </div>
  </section>
)

export default AIMarketing
