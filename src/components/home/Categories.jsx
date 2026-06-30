const Categories = () => (
  <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {[
      { title: 'Apparel', description: 'Curated styles for modern wardrobes' },
      { title: 'Shoes', description: 'Performance and everyday essentials' },
      { title: 'Accessories', description: 'Complete every look with polish' },
      { title: 'Sale', description: 'Premium savings on select pieces' },
    ].map((item) => (
      <div key={item.title} className="group rounded-[2rem] border border-stone-200 bg-white/86 p-8 text-center transition hover:-translate-y-1 hover:border-teal-500">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-stone-100 text-xl text-teal-700">+</div>
        <h3 className="mt-6 text-xl font-semibold text-stone-900">{item.title}</h3>
        <p className="mt-3 text-sm leading-6 text-stone-500">{item.description}</p>
      </div>
    ))}
  </section>
)

export default Categories
