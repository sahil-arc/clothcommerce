const SectionTitle = ({ title, subtitle }) => (
  <div className="space-y-2">
    <p className="text-sm uppercase tracking-[0.35em] text-teal-700">{subtitle}</p>
    <h2 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">{title}</h2>
  </div>
)

export default SectionTitle
