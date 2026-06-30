import PageHeader from '../components/common/PageHeader'

const ComingSoon = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Coming soon" breadcrumb="Home / Coming soon" subtitle="An exciting new destination is on the way." />
    <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-8 text-center shadow-soft sm:p-10">
      <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Stay tuned</p>
      <h2 className="mt-4 text-3xl font-semibold text-stone-900">This experience is launching soon.</h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-stone-500">We’re preparing a new collection and feature set for your next visit.</p>
    </div>
  </div>
)

export default ComingSoon
