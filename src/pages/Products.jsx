import FilterSidebar from '../components/product/FilterSidebar'
import PageHeader from '../components/common/PageHeader'
import ProductGrid from '../components/product/ProductGrid'
import SearchBar from '../components/product/SearchBar'
import SortDropdown from '../components/product/SortDropdown'

const Products = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Browse products" breadcrumb="Home / Products" subtitle="Explore a curated selection of timeless essentials and modern staples." />
    <div className="grid gap-6 lg:grid-cols-[280px_1fr] lg:gap-8">
      <div className="space-y-6">
        <SearchBar />
        <FilterSidebar />
      </div>
      <div className="space-y-6">
        <SortDropdown />
        <ProductGrid />
      </div>
    </div>
  </div>
)

export default Products
