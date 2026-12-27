import { useParams, useNavigate, Navigate, } from 'react-router-dom';
import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppRoute } from '../../routes';
import ReviewForm from '../../components/review-form/review-form';
import ReviewsList from '../../components/reviews-list/reviews-list';
import Map from '../../components/map/map';
import OffersList from '../../components/offers-list/offers-list';
import Spinner from '../../components/spinner/spinner';
import Header from '../../components/header/header';
import { fetchOfferDataAction, toggleFavoriteAction } from '../../store/thunks';
import { State } from '../../store/root-reducer';
import { AppDispatch } from '../../store';
import { setAuthorizationStatus } from '../../store/slices/user-slice';

function OfferPage(): JSX.Element {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const offer = useSelector((state: State) => state.offerData.offer);
  const nearbyOffers = useSelector((state: State) => state.offerData.nearbyOffers);
  const reviews = useSelector((state: State) => state.offerData.reviews);
  const isOfferDataLoading = useSelector((state: State) => state.offerData.isOfferDataLoading);
  const isOfferNotFound = useSelector((state: State) => state.offerData.isOfferNotFound);
  const isAuthorized = useSelector((state: State) => state.user.authorizationStatus);

  const handleFavoriteClick = () => {
    const token = localStorage.getItem('six-cities-token');
    if (!isAuthorized || !token) {
      dispatch(setAuthorizationStatus(false));
      localStorage.removeItem('six-cities-token');
      navigate(AppRoute.Login);
      return;
    }
    if (offer) {
      dispatch(toggleFavoriteAction(offer.id, offer.isFavorite));
    }
  };

  useEffect(() => {
    if (id) {
      dispatch(fetchOfferDataAction(id));
    }
  }, [id, dispatch]);

  const mapOffers = useMemo(
    () => (offer ? [...nearbyOffers, offer] : nearbyOffers),
    [nearbyOffers, offer]
  );

  if (isOfferDataLoading) {
    return <Spinner />;
  }

  if (isOfferNotFound) {
    return <Navigate to={AppRoute.NotFound} replace />;
  }

  if (!offer) {
    return <Spinner />;
  }

  const typeLabel = offer.type[0].toUpperCase() + offer.type.slice(1);
  const bedroomsLabel = `${offer.bedrooms} ${offer.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}`;
  const adultsLabel = `Max ${offer.maxAdults} ${offer.maxAdults === 1 ? 'adult' : 'adults'}`;
  const ratingStarsWidth = `${Math.floor((Math.round(offer.rating) / 5) * 147) + 0.5}px`;

  return (
    <div className="page">
      <Header />

      <main className="page__main page__main--offer">
        <section className="offer">
          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              {offer.images.slice(0, 6).map((image) => (
                <div className="offer__image-wrapper" key={image}>
                  <img className="offer__image" src={image} alt="Photo studio" />
                </div>
              ))}
            </div>
          </div>

          <div className="offer__container container">
            <div className="offer__wrapper">
              {offer.isPremium && (
                <div className="offer__mark">
                  <span>Premium</span>
                </div>
              )}

              <div className="offer__name-wrapper">
                <h1 className="offer__name">{offer.title}</h1>
                <button
                  className={`offer__bookmark-button button ${offer.isFavorite ? 'offer__bookmark-button--active' : ''}`}
                  type="button"
                  onClick={handleFavoriteClick}
                >
                  <svg className="offer__bookmark-icon" width="31" height="33">
                    <use xlinkHref="#icon-bookmark"></use>
                  </svg>
                  <span className="visually-hidden">
                    {offer.isFavorite ? 'In bookmarks' : 'To bookmarks'}
                  </span>
                </button>
              </div>

              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span style={{ width: ratingStarsWidth }}></span>
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">{offer.rating}</span>
              </div>

              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">{typeLabel}</li>
                <li className="offer__feature offer__feature--bedrooms">{bedroomsLabel}</li>
                <li className="offer__feature offer__feature--adults">{adultsLabel}</li>
              </ul>

              <div className="offer__price">
                <b className="offer__price-value">&euro;{offer.price}</b>
                <span className="offer__price-text">&nbsp;night</span>
              </div>

              <div className="offer__inside">
                <h2 className="offer__inside-title">What&apos;s inside</h2>
                <ul className="offer__inside-list">
                  {offer.goods.map((good) => (
                    <li className="offer__inside-item" key={good}>
                      {good}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="offer__host">
                <h2 className="offer__host-title">Meet the host</h2>
                <div className="offer__host-user user">
                  <div
                    className={`offer__avatar-wrapper user__avatar-wrapper ${
                      offer.host.isPro ? 'offer__avatar-wrapper--pro' : ''
                    }`}
                  >
                    <img
                      className="offer__avatar user__avatar"
                      src={offer.host.avatarUrl}
                      width="74"
                      height="74"
                      alt="Host avatar"
                    />
                  </div>
                  <span className="offer__user-name">{offer.host.name}</span>
                  {offer.host.isPro && <span className="offer__user-status">Pro</span>}
                </div>
                <div className="offer__description">
                  <p className="offer__text">{offer.description}</p>
                </div>
              </div>

              <section className="offer__reviews reviews">
                <ReviewsList reviews={reviews} />
                {isAuthorized && <ReviewForm />}
              </section>
            </div>
          </div>

          <section className="offer__map map">
            <Map
              offers={mapOffers}
              activeOffer={offer}
              mapClassName="offer__map"
            />
          </section>
        </section>

        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">Other places in the neighbourhood</h2>
            <OffersList offers={nearbyOffers} variant="near-places" />
          </section>
        </div>
      </main>
    </div>
  );
}

export default OfferPage;
