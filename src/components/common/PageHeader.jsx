const PageHeader = ({ title, breadcrumb, subtitle }) => (
  <div className="mb-8 rounded-[2rem] border border-stone-200 bg-white/80 px-6 py-8 shadow-[0_16px_40px_rgba(15,23,42,0.04)] backdrop-blur-sm sm:px-8">
    <p className="text-sm uppercase tracking-[0.35em] text-teal-700">{breadcrumb}</p>
    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">{title}</h1>
    {subtitle && <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600">{subtitle}</p>}
  </div>
)

export default PageHeader
