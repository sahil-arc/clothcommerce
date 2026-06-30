import PageHeader from '../components/common/PageHeader'

const About = () => (
  <div className="space-y-10">
    <PageHeader title="About us" breadcrumb="Home / About" />
    <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-3xl border border-stone-200 bg-white/86 p-8">
        <h2 className="text-2xl font-semibold text-stone-900">Modern commerce with thoughtful details.</h2>
        <p className="mt-4 text-stone-600">We build seamless shopping experiences with performance, aesthetics, and accessibility in mind.</p>
      </div>
      <div className="rounded-3xl border border-stone-200 bg-white/86 p-8">
        <p className="text-stone-600">This architecture is designed for growth, allowing intuitive expansion into product, cart, and account features.</p>
      </div>
    </section>
  </div>
)

export default About
