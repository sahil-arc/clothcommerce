const Input = ({ label, className = '', id, ...props }) => (
  <label className="block text-sm font-medium text-stone-700" htmlFor={id}>
    <span className="mb-2 block text-sm text-stone-600">{label}</span>
    <input
      id={id}
      className={`w-full rounded-[1.25rem] border border-stone-300 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 ${className}`}
      {...props}
    />
  </label>
)

export default Input
