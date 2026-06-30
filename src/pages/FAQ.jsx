import PageHeader from '../components/common/PageHeader'
import { faqs } from '../data/mockData'

const FAQ = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Frequently asked questions" breadcrumb="Home / FAQ" subtitle="Helpful answers for shipping, returns, and order support." />
    <div className="space-y-4">
      {faqs.map((item) => (
        <details key={item.id} className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft">
          <summary className="cursor-pointer text-lg font-semibold text-stone-900">{item.question}</summary>
          <p className="mt-4 text-sm leading-7 text-stone-500">{item.answer}</p>
        </details>
      ))}
    </div>
  </div>
)

export default FAQ
