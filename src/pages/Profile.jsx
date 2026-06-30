import PageHeader from '../components/common/PageHeader'

const Profile = () => (
  <div className="space-y-10">
    <PageHeader title="Your profile" breadcrumb="Home / Profile" />
    <div className="rounded-3xl border border-stone-200 bg-white/86 p-8">
      <p className="text-stone-600">User account details and settings will be displayed here.</p>
    </div>
  </div>
)

export default Profile
