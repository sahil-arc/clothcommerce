const Button = ({ children, as: Component = 'button', type = 'button', variant = 'primary', className = '', disabled = false, ...props }) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500/20 disabled:cursor-not-allowed disabled:opacity-60'

  const variantClasses = {
    primary: 'bg-stone-900 text-white shadow-[0_16px_40px_rgba(17,24,39,0.12)] hover:bg-stone-800 hover:-translate-y-0.5',
    secondary: 'border border-stone-300 bg-white text-stone-700 hover:border-teal-600 hover:text-teal-700 hover:-translate-y-0.5',
    ghost: 'bg-transparent text-stone-600 hover:text-stone-900',
  }

  return (
    <Component type={Component === 'button' ? type : undefined} disabled={Component === 'button' ? disabled : undefined} className={`${baseClasses} ${variantClasses[variant] ?? variantClasses.primary} ${className}`} {...props}>
      {children}
    </Component>
  )
}

export default Button
