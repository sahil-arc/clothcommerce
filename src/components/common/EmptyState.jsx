const EmptyState = ({ title = 'No items found', description = 'Try updating the filter or search terms.' }) => (
  <div className="rounded-3xl border border-dashed border-stone-300 bg-white/75 p-8 text-center shadow-[0_16px_45px_rgba(15,23,42,0.05)] sm:p-10">
    <p className="text-2xl font-semibold text-stone-900">{title}</p>
    <p className="mt-3 text-sm text-stone-500">{description}</p>
  </div>
)

export default EmptyState
