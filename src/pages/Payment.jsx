import PageHeader from '../components/common/PageHeader'

const Payment = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Payment" breadcrumb="Home / Checkout / Payment" subtitle="Choose the payment method that fits your shopping style." />
    <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-8 text-sm leading-8 text-stone-500 shadow-soft">
      <p>Secure checkout supports card payments, digital wallets, and stored payment methods for returning customers. Every transaction is protected with encrypted processing and fraud monitoring.</p>
    </div>
  </div>
)

export default Payment
