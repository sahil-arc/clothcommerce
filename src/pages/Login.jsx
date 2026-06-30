import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import Input from '../components/common/Input'

const Login = () => (
  <div className="rounded-[2rem] border border-stone-200 bg-white/80 p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)] sm:p-8">
    <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Welcome back</p>
    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">Sign in to your account</h1>
    <p className="mt-3 text-sm leading-7 text-stone-600">Access saved addresses, orders, and favorites in seconds.</p>

    <form className="mt-8 space-y-5">
      <Input id="email" label="Email" type="email" placeholder="you@example.com" />
      <Input id="password" label="Password" type="password" placeholder="Enter password" />
      <Button className="w-full">Sign in</Button>
    </form>

    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-stone-600">
      <Link to="/register" className="text-teal-700 hover:text-teal-800">Create account</Link>
      <Link to="/" className="hover:text-stone-900">Return home</Link>
    </div>
  </div>
)

export default Login
