const Badge = ({ children, variant = 'default' }) => {
  const variantClasses = {
    default: 'border-stone-200 bg-stone-50 text-stone-600',
    accent: 'border-teal-500/30 bg-teal-600/10 text-teal-700',
    success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700',
  }

  return (
    <span className={`inline-flex min-h-7 items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${variantClasses[variant] ?? variantClasses.default}`}>
      {children}
    </span>
  )
}

export default Badge
