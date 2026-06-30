const Features = () => (
  <section className="grid gap-6 sm:grid-cols-3">
    {[
      { label: 'Fast shipping', detail: 'Delivered within 2-4 business days' },
      { label: 'Secure checkout', detail: 'Encrypted payments with trusted providers' },
      { label: 'Premium support', detail: 'Dedicated support for every customer' },
    ].map((feature) => (
      <div key={feature.label} className="soft-card p-8">
        <div className="flex h-14 w-14 items-center justify-center rounded-[1.25rem] bg-stone-100 text-xl text-teal-700">✓</div>
        <h3 className="mt-6 text-xl font-semibold text-stone-900">{feature.label}</h3>
        <p className="mt-3 text-sm leading-7 text-stone-600">{feature.detail}</p>
      </div>
    ))}
  </section>
)

export default Features
