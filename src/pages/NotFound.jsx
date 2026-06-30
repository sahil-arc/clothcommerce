import { Link } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'

const NotFound = () => (
  <div className="space-y-10">
    <PageHeader title="Page not found" breadcrumb="Home / 404" />
    <div className="rounded-3xl border border-stone-200 bg-white/86 p-10 text-center">
      <p className="text-xl font-semibold text-stone-900">We couldn't find that page.</p>
      <p className="mt-3 text-stone-500">Please check the URL or return to the home page.</p>
      <Link className="mt-6 inline-flex rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-teal-700" to="/">
        Back to home
      </Link>
    </div>
  </div>
)

export default NotFound
