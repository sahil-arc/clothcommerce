import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import PageHeader from '../components/common/PageHeader'

const ErrorPage = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Something went wrong" breadcrumb="Home / Error" subtitle="A transient issue interrupted your experience. Please try again." />
    <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-8 text-center shadow-soft sm:p-10">
      <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Server error</p>
      <h2 className="mt-4 text-3xl font-semibold text-stone-900">We hit an unexpected issue.</h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-stone-500">Please refresh the page or return home while we investigate.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/"><Button>Return home</Button></Link>
        <Link to="/contact"><Button variant="secondary">Contact support</Button></Link>
      </div>
    </div>
  </div>
)

export default ErrorPage
