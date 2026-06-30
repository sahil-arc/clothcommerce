import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import Input from '../components/common/Input'

const ForgotPassword = () => (
  <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft sm:p-8">
    <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Password reset</p>
    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">Recover your account</h1>
    <p className="mt-3 text-sm leading-7 text-stone-500">Enter your email and we’ll send a secure reset link to help you back in.</p>
    <form className="mt-8 space-y-5">
      <Input id="email" label="Email" type="email" placeholder="you@example.com" />
      <Button className="w-full">Send reset link</Button>
    </form>
    <div className="mt-6 text-sm text-stone-500">
      <Link to="/login" className="text-teal-700 hover:text-teal-600">Back to login</Link>
    </div>
  </div>
)

export default ForgotPassword
