import PageHeader from '../components/common/PageHeader'

const PrivacyPolicy = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Privacy policy" breadcrumb="Home / Privacy" subtitle="How we protect your data and communicate clearly about your information." />
    <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-8 text-sm leading-8 text-stone-500 shadow-soft">
      <p>We use your information to create a secure, personalized shopping experience and to communicate relevant updates about your order and account. We do not share your data for unrelated marketing purposes without your consent.</p>
    </div>
  </div>
)

export default PrivacyPolicy
