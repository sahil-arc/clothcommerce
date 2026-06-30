const Rating = ({ value = 5, count = 0 }) => (
  <div className="flex items-center gap-2 text-sm text-stone-600">
    <span className="text-teal-700">★</span>
    <span className="font-semibold text-stone-900">{value.toFixed(1)}</span>
    {count > 0 && <span className="text-stone-500">({count} reviews)</span>}
  </div>
)

export default Rating
