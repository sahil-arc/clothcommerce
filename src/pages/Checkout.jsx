import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import PageHeader from '../components/common/PageHeader'

const Checkout = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Checkout" breadcrumb="Home / Checkout" subtitle="Secure, streamlined, and designed to keep the focus on completion." />
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
      <section className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft sm:p-8">
        <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Shipping</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Input label="First name" placeholder="Avery" />
          <Input label="Last name" placeholder="Morgan" />
          <Input label="Email" type="email" placeholder="you@example.com" />
          <Input label="Phone" placeholder="(555) 000-0000" />
        </div>
        <div className="mt-4">
          <Input label="Address" placeholder="24 Harbor Lane" />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/payment"><Button as="span">Continue to payment</Button></Link>
          <Link to="/cart"><Button as="span" variant="secondary">Back to cart</Button></Link>
        </div>
      </section>

      <aside className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft sm:p-8">
        <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Order summary</p>
        <div className="mt-6 space-y-3 text-sm text-stone-600">
          <div className="flex items-center justify-between"><span>Luxury jacket</span><span>$189</span></div>
          <div className="flex items-center justify-between"><span>Shipping</span><span>Free</span></div>
          <div className="flex items-center justify-between border-t border-stone-200 pt-3 text-base font-semibold text-stone-900"><span>Total</span><span>$189</span></div>
        </div>
      </aside>
    </div>
  </div>
)

export default Checkout
