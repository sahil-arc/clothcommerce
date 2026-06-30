import PageHeader from '../components/common/PageHeader'

const Error = () => (
  <div className="space-y-10">
    <PageHeader title="Something went wrong" breadcrumb="Home / Error" />
    <div className="rounded-3xl border border-stone-200 bg-white/86 p-10 text-center">
      <p className="text-xl font-semibold text-stone-900">An unexpected error occurred.</p>
      <p className="mt-3 text-stone-500">Please refresh the page or try again later.</p>
    </div>
  </div>
)

export default Error
