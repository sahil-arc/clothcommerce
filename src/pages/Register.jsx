import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import Input from '../components/common/Input'

const Register = () => (
  <div className="rounded-[2rem] border border-stone-200 bg-white/80 p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)] sm:p-8">
    <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Create account</p>
    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">Join the premium club</h1>
    <p className="mt-3 text-sm leading-7 text-stone-600">Enjoy faster checkout, saved favorites, and early access to drops.</p>

    <form className="mt-8 space-y-5">
      <Input id="name" label="Name" type="text" placeholder="Your full name" />
      <Input id="email" label="Email" type="email" placeholder="you@example.com" />
      <Input id="password" label="Password" type="password" placeholder="Create a password" />
      <Button className="w-full">Register</Button>
    </form>

    <div className="mt-6 text-sm text-stone-600">
      Already have an account? <Link to="/login" className="text-teal-700 hover:text-teal-800">Sign in</Link>
    </div>
  </div>
)

export default Register
