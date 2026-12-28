import { Link } from 'react-router-dom';
import { Offer } from '../../types';
import { AppRoute } from '../../routes';
import PlaceCard from '../../components/place-card/place-card';
import { useSelector, useDispatch } from 'react-redux';
import { selectFavoriteOffers } from '../../store/selectors';
import { useEffect, useMemo, useState } from 'react';
import { State } from '../../store/root-reducer';
import { AppDispatch } from '../../store';
import { fetchFavoriteOffersAction } from '../../store/thunks';
import Spinner from '../../components/spinner/spinner';
import Header from '../../components/header/header';

function FavoritesPage(): JSX.Element {
  const dispatch = useDispatch<AppDispatch>();

  const favoriteOffersFromStore = useSelector(selectFavoriteOffers);
  const isOffersDataLoading = useSelector((state: State) => state.offers.isOffersDataLoading);

  const [favoriteOffers, setFavoriteOffers] = useState<Offer[]>([]);

  useEffect(() => {
    dispatch(fetchFavoriteOffersAction());
  }, [dispatch]);

  useEffect(() => {
    if (favoriteOffersFromStore.length > 0) {
      setFavoriteOffers(favoriteOffersFromStore);
    }
  }, [favoriteOffersFromStore]);

  const handleFavoriteToggle = (offerId: string) => {
    setFavoriteOffers((prev) => prev.filter((offer) => offer.id !== offerId));
  };

  const offersByCity = useMemo(
    () => favoriteOffers.reduce<Record<string, Offer[]>>((acc, offer) => {
      const cityName = offer.city.name;
      return {
        ...acc,
        [cityName]: [...(acc[cityName] ?? []), offer],
      };
    }, {}),
    [favoriteOffers]
  );

  return (
    <div className={`page ${favoriteOffers.length === 0 ? 'page--favorites-empty' : ''}`}>
      <Header />

      <main className={`page__main page__main--favorites ${favoriteOffers.length === 0 ? 'page__main--favorites-empty' : ''}`}>
        <div className="page__favorites-container container">
          <section className={`favorites ${favoriteOffers.length === 0 ? 'favorites--empty' : ''}`}>
            {favoriteOffers.length > 0 && (
              <h1 className="favorites__title">Saved listing</h1>
            )}

            {isOffersDataLoading && <Spinner />}

            {!isOffersDataLoading && favoriteOffers.length === 0 && (
              <div className="favorites__status-wrapper">
                <b className="favorites__status">Nothing yet saved.</b>
                <p className="favorites__status-description">
                  Save properties to narrow down search or plan your future trips.
                </p>
              </div>
            )}

            {!isOffersDataLoading && favoriteOffers.length > 0 && (
              <ul className="favorites__list">
                {Object.entries(offersByCity).map(([cityName, cityOffers]) => (
                  <li className="favorites__locations-items" key={cityName}>
                    <div className="favorites__locations locations locations--current">
                      <div className="locations__item">
                        <Link className="locations__item-link" to={AppRoute.Main}>
                          <span>{cityName}</span>
                        </Link>
                      </div>
                    </div>
                    <div className="favorites__places">
                      {cityOffers.map((offer) => (
                        <PlaceCard
                          key={offer.id}
                          offer={offer}
                          variant="near-places"
                          onFavoriteToggle={handleFavoriteToggle}
                        />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>

      <footer className="footer container">
        <Link className="footer__logo-link" to={AppRoute.Main}>
          <img className="footer__logo" src="/img/logo.svg" alt="6 cities logo" width="64" height="33"/>
        </Link>
      </footer>
    </div>
  );
}

export default FavoritesPage;
