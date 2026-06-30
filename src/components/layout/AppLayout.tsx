import { Outlet } from 'react-router-dom'

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-[#fcfbf7] text-stone-900">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Outlet />
      </main>

      <footer className="border-t border-stone-200 bg-white/95 py-4 text-center text-sm text-stone-500">
        Crafted for a premium, modern commerce experience.
      </footer>
    </div>
  )
}

export default AppLayout
