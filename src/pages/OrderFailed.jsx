import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import PageHeader from '../components/common/PageHeader'

const OrderFailed = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Payment issue" breadcrumb="Home / Checkout / Payment" subtitle="We could not complete your order. No charges were made, and you can try again safely." />
    <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-8 text-center shadow-soft sm:p-10">
      <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Try again</p>
      <h2 className="mt-4 text-3xl font-semibold text-stone-900">We ran into a payment problem.</h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-stone-500">Please review your payment details or choose a different method. Your cart is still saved for you.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/checkout"><Button>Return to checkout</Button></Link>
        <Link to="/cart"><Button variant="secondary">Review cart</Button></Link>
      </div>
    </div>
  </div>
)

export default OrderFailed
