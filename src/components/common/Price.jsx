const Price = ({ price, originalPrice }) => (
  <div className="flex items-center gap-2">
    <span className="text-base font-semibold text-stone-900">${price}</span>
    {originalPrice && <span className="text-sm text-stone-500 line-through">${originalPrice}</span>}
  </div>
)

export default Price
