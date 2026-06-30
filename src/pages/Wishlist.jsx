import PageHeader from '../components/common/PageHeader'

const Wishlist = () => (
  <div className="space-y-10">
    <PageHeader title="Wishlist" breadcrumb="Home / Wishlist" />
    <div className="rounded-3xl border border-stone-200 bg-white/86 p-8">
      <p className="text-stone-600">Saved items and curated products will appear here.</p>
    </div>
  </div>
)

export default Wishlist
