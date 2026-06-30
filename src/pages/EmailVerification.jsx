import Button from '../components/common/Button'

const EmailVerification = () => (
  <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft sm:p-8">
    <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Confirm email</p>
    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">Check your inbox</h1>
    <p className="mt-3 text-sm leading-7 text-stone-500">We sent a confirmation link to your email. Open it to complete setup and continue shopping.</p>
    <div className="mt-8">
      <Button className="w-full">Resend email</Button>
    </div>
  </div>
)

export default EmailVerification
