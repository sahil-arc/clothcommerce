import CartItem from '../components/cart/CartItem'
import CartSummary from '../components/cart/CartSummary'
import CouponBox from '../components/cart/CouponBox'
import PageHeader from '../components/common/PageHeader'

const Cart = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Shopping cart" breadcrumb="Home / Cart" subtitle="Review your selections, apply savings, and move confidently to checkout." />
    <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr] lg:gap-8">
      <div className="space-y-4">
        <CartItem />
        <CartItem />
      </div>
      <div className="space-y-6">
        <CartSummary />
        <CouponBox />
      </div>
    </div>
  </div>
)

export default Cart
