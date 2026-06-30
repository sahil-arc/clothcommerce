const RelatedProducts = () => (
  <div className="space-y-4 rounded-3xl border border-stone-200 bg-white/86 p-6">
    <p className="text-sm uppercase tracking-[0.3em] text-teal-700">Related products</p>
    <div className="grid gap-4 sm:grid-cols-2">
      {[1, 2].map((item) => (
        <div key={item} className="rounded-3xl border border-stone-200 bg-stone-100 p-4">
          <p className="text-sm text-stone-600">Product {item}</p>
        </div>
      ))}
    </div>
  </div>
)

export default RelatedProducts
