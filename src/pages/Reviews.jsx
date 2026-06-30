import PageHeader from '../components/common/PageHeader'
import ReviewCard from '../components/product/ReviewCard'
import { reviews } from '../data/mockData'

const Reviews = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Reviews" breadcrumb="Home / Reviews" subtitle="See how customers experience the pieces they keep returning to." />
    <div className="grid gap-6 md:grid-cols-2">
      {reviews.map((review) => (
        <ReviewCard key={review.id} name={review.name} title={review.title} text={review.text} rating={review.rating} />
      ))}
    </div>
  </div>
)

export default Reviews
