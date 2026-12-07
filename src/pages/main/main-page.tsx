import { Link } from 'react-router-dom';
import { AppRoute } from '../../routes';
import { useState, useCallback, useMemo } from 'react';
import OffersList from '../../components/offers-list/offers-list';
import { Offer } from '../../types';
import Map from '../../components/map/map';
import { State } from '../../store/root-reducer';
import CitiesList from '../../components/cities-list/cities-list';
import { useSelector, useDispatch } from 'react-redux';
import SortingOptions from '../../components/sorting-options/sorting-options';
import Spinner from '../../components/spinner/spinner';
import { changeCity } from '../../store/slices/offers-slice';
import { AppDispatch } from '../../store';
import MainEmpty from '../../components/main-empty/main-empty';

function MainPage(): JSX.Element {
  const dispatch = useDispatch<AppDispatch>();
  const city = useSelector((state: State) => state.offers.city);
  const allOffers = useSelector((state: State) => state.offers.offers);
  const isOffersDataLoading = useSelector((state: State) => state.offers.isOffersDataLoading);
  const isAuthorized = useSelector((state: State) => state.user.authorizationStatus);

  const [currentSorting, setCurrentSorting] = useState('Popular');

  const filteredOffers = allOffers.filter(
    (offer) => offer.city.name === city
  );

  const sortedOffers = useMemo(() => {
    const filtered = allOffers.filter((offer) => offer.city.name === city);

    return [...filtered].sort((a, b) => {
      switch (currentSorting) {
        case 'Price: low to high': return a.price - b.price;
        case 'Price: high to low': return b.price - a.price;
        case 'Top rated first': return b.rating - a.rating;
        default: return 0;
      }
    });
  }, [allOffers, city, currentSorting]);

  const [activeOffer, setActiveOffer] = useState<Offer | null>(null);
  void activeOffer;

  const handleCardMouseEnter = useCallback((offer: Offer) => {
    setActiveOffer(offer);
  }, []);

  const handleCardMouseLeave = useCallback(() => {
    setActiveOffer(null);
  }, []);

  const handleCityChange = (newCity: string) => {
    dispatch(changeCity(newCity));
  };

  const favoriteCount = allOffers.filter((offer) => offer.isFavorite).length;

  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link header__logo-link--active" to={AppRoute.Main}>
                <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width="81" height="41"/>
              </Link>
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                {isAuthorized ? (
                  <>
                    <li className="header__nav-item user">
                      <Link className="header__nav-link header__nav-link--profile" to={AppRoute.Favorites}>
                        <div className="header__avatar-wrapper user__avatar-wrapper">
                        </div>
                        <span className="header__user-name user__name">Oliver.conner@gmail.com</span>
                        <span className="header__favorite-count">{favoriteCount}</span>
                      </Link>
                    </li>
                    <li className="header__nav-item">
                      <Link className="header__nav-link" to={AppRoute.Login}>
                        <span className="header__signout">Sign out</span>
                      </Link>
                    </li>
                  </>
                ) : (
                  <li className="header__nav-item user">
                    <Link className="header__nav-link header__nav-link--profile" to={AppRoute.Login}>
                      <div className="header__avatar-wrapper user__avatar-wrapper">
                      </div>
                      <span className="header__login">Sign in</span>
                    </Link>
                  </li>
                )}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main className={`page__main page__main--index ${sortedOffers.length === 0 ? 'page__main--index-empty' : ''}`}>
        <h1 className="visually-hidden">Cities</h1>

        <CitiesList currentCity={city} onCityChange={handleCityChange}/>

        {isOffersDataLoading && <Spinner />}

        {!isOffersDataLoading && sortedOffers.length === 0 && (
          <MainEmpty city={city} />
        )}

        {!isOffersDataLoading && sortedOffers.length > 0 && (
          <div className="cities">
            <div className="cities__places-container container">
              <section className="cities__places places">
                <h2 className="visually-hidden">Places</h2>
                <b className="places__found">{filteredOffers.length} places to stay in {city}</b>

                <SortingOptions
                  currentSorting={currentSorting}
                  onSortingChange={setCurrentSorting}
                />

                <OffersList
                  offers={sortedOffers}
                  onCardMouseEnter={handleCardMouseEnter}
                  onCardMouseLeave={handleCardMouseLeave}
                />
              </section>

              <div className="cities__right-section">
                <Map offers={sortedOffers} activeOffer={activeOffer} />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default MainPage;
