const ProductReviews = () => (
  <div className="rounded-3xl border border-stone-200 bg-white/86 p-6">
    <p className="text-sm uppercase tracking-[0.3em] text-teal-700">Reviews</p>
    <div className="mt-4 space-y-4">
      {[1, 2].map((review) => (
        <div key={review} className="rounded-3xl border border-stone-200 bg-stone-100 p-4">
          <p className="text-sm text-stone-600">Excellent craftsmanship and premium feel.</p>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-stone-500">Verified buyer</p>
        </div>
      ))}
    </div>
  </div>
)

export default ProductReviews
