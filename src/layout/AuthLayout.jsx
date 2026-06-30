import { Outlet } from 'react-router-dom'

const AuthLayout = () => (
  <div className="min-h-screen bg-[#fcfbf7] text-stone-900">
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-8">
      <div className="hidden flex-1 rounded-[2rem] border border-stone-200 bg-stone-100/70 p-8 shadow-soft lg:block">
        <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Secure access</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-stone-900">Welcome back to the premium storefront.</h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-stone-500">Manage orders, save preferences, and continue shopping with a calm, secure experience.</p>
      </div>
      <div className="w-full max-w-md">
        <Outlet />
      </div>
    </main>
  </div>
)

export default AuthLayout
