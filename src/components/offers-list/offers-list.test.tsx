import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import OffersList from './offers-list';
import { rootReducer, State } from '../../store/root-reducer';
import { Offer } from '../../types';

const mockOffer: Offer = {
  id: '1',
  title: 'Test offer',
  type: 'apartment',
  price: 100,
  city: { name: 'Paris', location: { latitude: 0, longitude: 0, zoom: 10 } },
  location: { latitude: 0, longitude: 0, zoom: 10 },
  isFavorite: false,
  isPremium: false,
  rating: 4.5,
  previewImage: 'img.jpg',
  images: [],
  bedrooms: 2,
  maxAdults: 4,
  goods: ['Wi-Fi'],
  host: { name: 'Host', avatarUrl: 'avatar.jpg', isPro: false },
  description: 'Description',
};

const createStore = () =>
  configureStore({
    reducer: rootReducer,
    preloadedState: {
      user: { authorizationStatus: false, userEmail: null, isAuthChecked: true },
      offers: { city: 'Paris', offers: [], favoriteOffers: [], isOffersDataLoading: false, error: null },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false, isOfferNotFound: false },
    } as Partial<State>,
  });

describe('OffersList', () => {
  it('должен рендерить карточки офферов', () => {
    const store = createStore();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <OffersList offers={[mockOffer]} />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Test offer')).toBeInTheDocument();
  });
});
