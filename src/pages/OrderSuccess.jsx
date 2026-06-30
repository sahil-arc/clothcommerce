import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import PageHeader from '../components/common/PageHeader'

const OrderSuccess = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Order confirmed" breadcrumb="Home / Checkout / Success" subtitle="Your order is on its way to becoming part of your daily ritual." />
    <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-8 text-center shadow-soft sm:p-10">
      <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Thank you</p>
      <h2 className="mt-4 text-3xl font-semibold text-stone-900">Your purchase is confirmed.</h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-stone-500">A confirmation email with your order number and delivery estimate is on its way. You can also track updates in your account.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/orders"><Button>View orders</Button></Link>
        <Link to="/products"><Button variant="secondary">Continue shopping</Button></Link>
      </div>
    </div>
  </div>
)

export default OrderSuccess
