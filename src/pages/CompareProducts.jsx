import PageHeader from '../components/common/PageHeader'
import EmptyState from '../components/common/EmptyState'

const CompareProducts = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Compare products" breadcrumb="Home / Compare" subtitle="Review key details side by side before choosing your next piece." />
    <EmptyState title="No products selected" description="Pick a few favorites and compare fit, price, and styling at a glance." />
  </div>
)

export default CompareProducts
