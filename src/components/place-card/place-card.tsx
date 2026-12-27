import { Offer } from '../../types';
import { Link, useNavigate } from 'react-router-dom';
import { memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../store';
import { State } from '../../store/root-reducer';
import { toggleFavoriteAction } from '../../store/thunks';
import { AppRoute } from '../../routes';

type PlaceCardProps = {
  offer: Offer;
  variant?: 'cities' | 'near-places';
  onMouseEnter?: (offer: Offer) => void;
  onMouseLeave?: () => void;
  onFavoriteToggle?: (offerId: string) => void;
};

function PlaceCard({
  offer,
  variant = 'cities',
  onMouseEnter,
  onMouseLeave,
  onFavoriteToggle,
}: PlaceCardProps) {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const isAuthorized = useSelector((state: State) => state.user.authorizationStatus);

  const handleFavoriteClick = () => {
    if (!isAuthorized) {
      navigate(AppRoute.Login);
      return;
    }
    dispatch(toggleFavoriteAction(offer.id, offer.isFavorite));
    onFavoriteToggle?.(offer.id);
  };

  const {
    id,
    title,
    type,
    price,
    rating,
    isPremium,
    isFavorite,
    previewImage,
  } = offer;

  const cardClass = variant === 'cities' ? 'cities__card' : 'near-places__card';
  const imageWrapperClass =
    variant === 'cities' ? 'cities__image-wrapper' : 'near-places__image-wrapper';
  const starsWidth = Math.floor((Math.round(rating) / 5) * 73) + 0.5;

  return (
    <article
      className={`${cardClass} place-card`}
      onMouseEnter={() => onMouseEnter?.(offer)}
      onMouseLeave={() => onMouseLeave?.()}
    >
      {isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}

      <div className={`${imageWrapperClass} place-card__image-wrapper`}>
        <Link to={`/offer/${id}`}>
          <img
            className="place-card__image"
            src={previewImage}
            width="260"
            height="200"
            alt="Place"
          />
        </Link>
      </div>

      <div className="place-card__info">
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">&euro;{price}</b>
            <span className="place-card__price-text">&#47;&nbsp;night</span>
          </div>
          <button
            className={`place-card__bookmark-button button ${
              isFavorite ? 'place-card__bookmark-button--active' : ''
            }`}
            type="button"
            onClick={handleFavoriteClick}
          >
            <svg className="place-card__bookmark-icon" width="18" height="19">
              <use xlinkHref="#icon-bookmark"></use>
            </svg>
            <span className="visually-hidden">
              {isFavorite ? 'In bookmarks' : 'To bookmarks'}
            </span>
          </button>
        </div>

        <div className="place-card__rating rating">
          <div className="place-card__stars rating__stars">
            <span style={{ width: `${starsWidth}px` }}></span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>

        <h2 className="place-card__name">
          <Link to={`/offer/${id}`}>{title}</Link>
        </h2>

        <p className="place-card__type">{type[0].toUpperCase() + type.slice(1)}</p>
      </div>
    </article>
  );
}

const MemoizedPlaceCard = memo(PlaceCard);
export default MemoizedPlaceCard;
