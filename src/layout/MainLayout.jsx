import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import { Outlet } from 'react-router-dom'

const MainLayout = () => (
  <div className="min-h-screen bg-[linear-gradient(135deg,#fcfbf7_0%,#f5efe6_100%)] text-stone-900">
    <Header />
    <main className="mx-auto w-full max-w-[1320px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 xl:px-12">
      <Outlet />
    </main>
    <Footer />
  </div>
)

export default MainLayout
