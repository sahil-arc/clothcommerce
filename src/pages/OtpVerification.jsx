import Button from '../components/common/Button'
import Input from '../components/common/Input'

const OtpVerification = () => (
  <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft sm:p-8">
    <p className="text-sm uppercase tracking-[0.35em] text-teal-700">Verification</p>
    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">Enter your code</h1>
    <p className="mt-3 text-sm leading-7 text-stone-500">We sent a one-time passcode to your email. Enter it below to continue.</p>
    <form className="mt-8 space-y-5">
      <Input id="otp" label="One-time code" placeholder="123456" />
      <Button className="w-full">Verify code</Button>
    </form>
  </div>
)

export default OtpVerification
