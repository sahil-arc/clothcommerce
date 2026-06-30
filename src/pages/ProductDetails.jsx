import ProductGallery from '../components/product/ProductGallery'
import ProductInfo from '../components/product/ProductInfo'
import ProductReviews from '../components/product/ProductReviews'
import RelatedProducts from '../components/product/RelatedProducts'
import PageHeader from '../components/common/PageHeader'

const ProductDetails = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Product details" breadcrumb="Home / Products / Product details" subtitle="Discover the details, craftsmanship, and customer feedback behind each piece." />
    <div className="grid gap-6 lg:grid-cols-[1.3fr_0.95fr] lg:gap-8">
      <ProductGallery />
      <div className="space-y-6">
        <ProductInfo />
        <ProductReviews />
      </div>
    </div>
    <RelatedProducts />
  </div>
)

export default ProductDetails
