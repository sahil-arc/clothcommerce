import PageHeader from '../components/common/PageHeader'
import ProductGrid from '../components/product/ProductGrid'

const RecentlyViewed = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Recently viewed" breadcrumb="Home / Recently viewed" subtitle="Pick up where you left off with your latest discoveries." />
    <ProductGrid />
  </div>
)

export default RecentlyViewed
