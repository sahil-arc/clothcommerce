const Testimonials = () => (
  <section className="space-y-8">
    <div className="grid gap-4 md:grid-cols-[1fr_0.75fr] md:items-end">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Testimonials</p>
        <h2 className="mt-3 text-3xl font-semibold text-stone-900">What customers love</h2>
      </div>
      <p className="text-sm leading-7 text-stone-600">Real feedback from customers who appreciate elevated design, fast delivery, and a seamless shopping experience.</p>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {[
        { quote: 'Exceptional quality and effortless service.', author: 'Amelia J.' },
        { quote: 'Premium design with every detail thought through.', author: 'Noah L.' },
        { quote: 'Fast delivery and a smooth checkout experience.', author: 'Sofia M.' },
      ].map((item) => (
        <div key={item.author} className="soft-card p-6">
          <p className="text-stone-600">“{item.quote}”</p>
          <p className="mt-6 text-sm font-semibold text-stone-900">{item.author}</p>
        </div>
      ))}
    </div>
  </section>
)

export default Testimonials
