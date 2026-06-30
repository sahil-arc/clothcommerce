import PageHeader from '../components/common/PageHeader'

const SavedCards = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Saved cards" breadcrumb="Home / Account / Payment" subtitle="Keep your preferred payment methods ready for future purchases." />
    <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-8 text-sm leading-8 text-stone-500 shadow-soft">
      <p>Your stored payment methods will appear here with secure masking and quick checkout support.</p>
    </div>
  </div>
)

export default SavedCards
