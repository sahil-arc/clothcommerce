import PageHeader from '../components/common/PageHeader'

const Terms = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Terms of use" breadcrumb="Home / Terms" subtitle="The rules that govern your use of our experience and services." />
    <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-8 text-sm leading-8 text-stone-500 shadow-soft">
      <p>By using our storefront, you agree to browse, purchase, and interact with our services in a respectful and lawful way. We reserve the right to update these terms to reflect changes in our service, products, or policies.</p>
    </div>
  </div>
)

export default Terms
