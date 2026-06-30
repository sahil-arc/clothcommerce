import PageHeader from '../components/common/PageHeader'
import { notifications } from '../data/mockData'

const NotificationsPage = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Notifications" breadcrumb="Home / Account / Notifications" subtitle="Keep up with delivery progress, launches, and account updates." />
    <div className="space-y-4">
      {notifications.map((item) => (
        <div key={item.id} className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft">
          <p className="font-semibold text-stone-900">{item.title}</p>
          <p className="mt-2 text-sm text-stone-500">{item.detail}</p>
          <p className="mt-3 text-xs uppercase tracking-[0.25em] text-stone-500">{item.time}</p>
        </div>
      ))}
    </div>
  </div>
)

export default NotificationsPage
