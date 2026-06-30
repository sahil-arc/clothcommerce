import PageHeader from '../components/common/PageHeader'
import { addresses } from '../data/mockData'

const AddressManagement = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Address book" breadcrumb="Home / Account / Addresses" subtitle="Manage delivery details for home, work, and gifting." />
    <div className="grid gap-6 md:grid-cols-2">
      {addresses.map((address) => (
        <div key={address.id} className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700">{address.label}</p>
          <p className="mt-4 font-semibold text-stone-900">{address.name}</p>
          <p className="mt-2 text-sm text-stone-500">{address.line1}</p>
          <p className="text-sm text-stone-500">{address.city}, {address.state} {address.postal}</p>
        </div>
      ))}
    </div>
  </div>
)

export default AddressManagement
