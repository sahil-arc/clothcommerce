import PageHeader from '../components/common/PageHeader'
import CollectionCard from '../components/product/CollectionCard'
import { collections } from '../data/mockData'

const Collections = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Collections" breadcrumb="Home / Collections" subtitle="Curated stories designed to feel editorial, calm, and unmistakably premium." />
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {collections.map((collection) => (
        <CollectionCard key={collection.id} title={collection.name} description={collection.description} accent={collection.accent} />
      ))}
    </div>
  </div>
)

export default Collections
