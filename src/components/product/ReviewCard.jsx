import Rating from '../common/Rating'

const ReviewCard = ({ name, title, text, rating }) => (
  <article className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft">
    <Rating value={rating} />
    <h3 className="mt-4 text-xl font-semibold text-stone-900">{title}</h3>
    <p className="mt-3 text-sm leading-7 text-stone-500">“{text}”</p>
    <p className="mt-5 text-sm font-semibold uppercase tracking-[0.25em] text-stone-500">{name}</p>
  </article>
)

export default ReviewCard
