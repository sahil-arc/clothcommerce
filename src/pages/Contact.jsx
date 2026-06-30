import ContactForm from '../components/contact/ContactForm'
import ContactInfo from '../components/contact/ContactInfo'
import PageHeader from '../components/common/PageHeader'

const Contact = () => (
  <div className="space-y-10">
    <PageHeader title="Contact us" breadcrumb="Home / Contact" />
    <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
      <ContactForm />
      <ContactInfo />
    </div>
  </div>
)

export default Contact
