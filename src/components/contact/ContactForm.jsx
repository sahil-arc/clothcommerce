import Button from '../common/Button'

const ContactForm = () => (
  <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft sm:p-8">
    <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Contact us</p>
    <form className="mt-6 space-y-4">
      <input className="w-full rounded-3xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20" placeholder="Name" aria-label="Name" />
      <input className="w-full rounded-3xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20" placeholder="Email" aria-label="Email" />
      <textarea className="w-full rounded-[1.75rem] border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20" placeholder="Message" rows="5" aria-label="Message" />
      <Button className="w-full sm:w-auto">Send Message</Button>
    </form>
  </div>
)

export default ContactForm
