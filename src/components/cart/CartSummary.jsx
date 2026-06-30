import { Link } from 'react-router-dom'
import Button from '../common/Button'

const CartSummary = () => (
  <div className="rounded-[2rem] border border-stone-200 bg-white/80 p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)] sm:p-8">
    <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Order summary</p>
    <div className="mt-6 space-y-4 text-sm text-stone-600">
      <div className="flex items-center justify-between"><span>Subtotal</span><span>$189</span></div>
      <div className="flex items-center justify-between"><span>Shipping</span><span>Free</span></div>
      <div className="flex items-center justify-between"><span>Discount</span><span>-$15</span></div>
      <div className="border-t border-stone-200 pt-4 text-base font-semibold text-stone-900">
        <div className="flex items-center justify-between"><span>Total</span><span>$174</span></div>
      </div>
    </div>
    <div className="mt-6 space-y-3">
      <Link to="/checkout"><Button as="span" className="w-full">Secure checkout</Button></Link>
      <Link to="/products"><Button as="span" variant="secondary" className="w-full">Continue shopping</Button></Link>
    </div>
  </div>
)

export default CartSummary
