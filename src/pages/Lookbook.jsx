import PageHeader from '../components/common/PageHeader'

const Lookbook = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Lookbook" breadcrumb="Home / Lookbook" subtitle="Editorial stories translated into wearable, modern looks." />
    <div className="grid gap-6 md:grid-cols-2">
      {[1, 2, 3, 4].map((item) => (
        <div key={item} className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft">
          <div className="h-56 rounded-[1.75rem] bg-gradient-to-br from-stone-100 via-white to-stone-100" />
          <p className="mt-4 text-sm uppercase tracking-[0.35em] text-teal-700">Editorial {item}</p>
          <p className="mt-2 text-lg font-semibold text-stone-900">Layered looks for calm confidence.</p>
        </div>
      ))}
    </div>
  </div>
)

export default Lookbook
