import PageHeader from '../components/common/PageHeader'
import CategoryCard from '../components/product/CategoryCard'
import { categories } from '../data/mockData'

const Categories = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Categories" breadcrumb="Home / Categories" subtitle="Browse the wardrobe by mood, function, and occasion." />
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {categories.map((category) => (
        <CategoryCard key={category.id} name={category.name} description={category.description} image={category.image} />
      ))}
    </div>
  </div>
)

export default Categories
