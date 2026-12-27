import Review from '../review/review';
import { Review as ReviewType } from '../../types';

type ReviewsListProps = {
  reviews: ReviewType[];
};

export default function ReviewsList({ reviews }: ReviewsListProps): JSX.Element {
  return (
    <>
      <h2 className="reviews__title">
        Reviews &middot; <span className="reviews__amount">{reviews.length}</span>
      </h2>
      <ul className="reviews__list">
        {reviews.slice(0, 10).map((review) => (
          <Review key={review.id} review={review} />
        ))}
      </ul>
    </>
  );
}
