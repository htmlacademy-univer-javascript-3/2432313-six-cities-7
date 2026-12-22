import { useParams } from 'react-router-dom';
import { AppRoute } from '../../routes';
import ReviewForm from '../../components/review-form/review-form';
import ReviewsList from '../../components/reviews-list/reviews-list';
import Map from '../../components/map/map';
import { nearPlaces } from '../../mocks/near-places';
import OffersList from '../../components/offers-list/offers-list';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { State } from '../../store/root-reducer';
import { AppDispatch } from '../../store';
import Spinner from '../../components/spinner/spinner';
import { useNavigate } from 'react-router-dom';
import { fetchOfferDataAction } from '../../store/thunks';
import Header from '../../components/header/header';
import { toggleFavoriteAction } from '../../store/thunks';

function OfferPage(): JSX.Element {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const offer = useSelector((state: State) => state.offerData.offer);
  const nearbyOffers = useSelector((state: State) => state.offerData.nearbyOffers);
  const reviews = useSelector((state: State) => state.offerData.reviews);
  const isOfferDataLoading = useSelector((state: State) => state.offerData.isOfferDataLoading);

  const isAuthorized = useSelector((state: State) => state.user.authorizationStatus);

  const handleFavoriteClick = () => {
    if (!isAuthorized) {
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

  useEffect(() => {
    if (!isOfferDataLoading && !offer) {
      navigate(AppRoute.NotFound);
    }
  }, [isOfferDataLoading, offer, navigate]);

  if (isOfferDataLoading) {
    return <Spinner />;
  }

  if (!offer) {
    return <Spinner />;
  }


  return (
    <div className="page">
      <Header />

      <main className="page__main page__main--offer">
        <section className="offer">
          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              {offer.images.slice(0, 6).map((image) => (
                <div className="offer__image-wrapper" key={image}>
                  <img className="offer__image" src={image} alt="Photo studio"/>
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
                  <span style={{width: '80%'}}></span>
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">4.8</span>
              </div>
              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">
                  Apartment
                </li>
                <li className="offer__feature offer__feature--bedrooms">
                  3 Bedrooms
                </li>
                <li className="offer__feature offer__feature--adults">
                  Max 4 adults
                </li>
              </ul>
              <div className="offer__price">
                <b className="offer__price-value">&euro;120</b>
                <span className="offer__price-text">&nbsp;night</span>
              </div>
              <div className="offer__inside">
                <h2 className="offer__inside-title">What&apos;s inside</h2>
                <ul className="offer__inside-list">
                  {offer.goods.map((good) => (
                    <li className="offer__inside-item" key={good}>{good}</li>
                  ))}
                </ul>
              </div>
              <div className="offer__host">
                <h2 className="offer__host-title">Meet the host</h2>
                <div className="offer__host-user user">
                  <div className="offer__avatar-wrapper offer__avatar-wrapper--pro user__avatar-wrapper">
                    <img className="offer__avatar user__avatar" src="img/avatar-angelina.jpg" width="74" height="74" alt="Host avatar"/>
                  </div>
                  <span className="offer__user-name">
                    Angelina
                  </span>
                  <span className="offer__user-status">
                    Pro
                  </span>
                </div>
                <div className="offer__description">
                  <p className="offer__text">
                    A quiet cozy and picturesque that hides behind a a river by the unique lightness of Amsterdam. The building is green and from 18th century.
                  </p>
                  <p className="offer__text">
                    An independent House, strategically located between Rembrand Square and National Opera, but where the bustle of the city comes to rest in this alley flowery and colorful.
                  </p>
                </div>
              </div>
              <section className="offer__reviews reviews">
                <ReviewsList reviews={reviews} />
                {isAuthorized && <ReviewForm />}
              </section>
            </div>
          </div>
          <section className="offer__map map">
            <Map offers={[...nearbyOffers, offer]} activeOffer={offer} mapClassName="offer__map" />
          </section>
        </section>
        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">Other places in the neighbourhood</h2>
            <OffersList
              offers={nearPlaces}
              variant="near-places"
            />
          </section>
        </div>
      </main>
    </div>
  );
}

export default OfferPage;
