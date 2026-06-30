import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import Input from '../components/common/Input'

const ResetPassword = () => (
  <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft sm:p-8">
    <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Secure update</p>
    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">Create a new password</h1>
    <p className="mt-3 text-sm leading-7 text-stone-500">Choose a strong new password to keep your account protected.</p>
    <form className="mt-8 space-y-5">
      <Input id="password" label="New password" type="password" placeholder="Enter a new password" />
      <Input id="confirmPassword" label="Confirm password" type="password" placeholder="Repeat password" />
      <Button className="w-full">Update password</Button>
    </form>
    <div className="mt-6 text-sm text-stone-500">
      <Link to="/login" className="text-teal-700 hover:text-teal-600">Back to login</Link>
    </div>
  </div>
)

export default ResetPassword
