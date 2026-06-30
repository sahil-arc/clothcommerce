import { Link } from 'react-router-dom'

const NotFoundPage = () => (
  <div className="rounded-3xl border border-stone-200 bg-white p-10 text-center shadow-xl shadow-stone-300/40">
    <h1 className="text-3xl font-semibold text-stone-900">Page not found</h1>
    <p className="mt-4 text-stone-500">The page you are looking for does not exist or has been moved.</p>
    <Link className="mt-6 inline-flex rounded-full bg-teal-600 px-5 py-3 text-sm font-medium text-stone-950 transition hover:bg-teal-700" to="/">
      Go home
    </Link>
  </div>
)

export default NotFoundPage
