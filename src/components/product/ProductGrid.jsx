import ProductCard from './ProductCard'

const ProductGrid = () => (
  <div className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
    {[1, 2, 3, 4].map((item) => (
      <ProductCard key={item} title={`Product ${item}`} price="$99" />
    ))}
  </div>
)

export default ProductGrid
