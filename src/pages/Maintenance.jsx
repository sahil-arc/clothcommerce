import PageHeader from '../components/common/PageHeader'

const Maintenance = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Maintenance mode" breadcrumb="Home / Maintenance" subtitle="We are briefly updating our experience to bring you a smoother journey." />
    <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-8 text-center shadow-soft sm:p-10">
      <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Be right back</p>
      <h2 className="mt-4 text-3xl font-semibold text-stone-900">We’ll be back shortly.</h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-stone-500">The storefront is temporarily unavailable while we refine the experience for you.</p>
    </div>
  </div>
)

export default Maintenance
