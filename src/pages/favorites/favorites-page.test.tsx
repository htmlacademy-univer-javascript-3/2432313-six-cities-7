import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import FavoritesPage from './favorites-page';
import { rootReducer, State } from '../../store/root-reducer';
import { Offer } from '../../types';
import { ThunkExtraArgument } from '../../types';

vi.mock('../../api', () => ({
  api: {
    get: vi.fn().mockResolvedValue({ data: [] }),
    post: vi.fn().mockResolvedValue({ data: {} }),
  },
}));

import { api } from '../../api';

const mockOffer: Offer = {
  id: '1',
  title: 'Test offer',
  type: 'apartment',
  price: 100,
  city: { name: 'Paris', location: { latitude: 0, longitude: 0, zoom: 10 } },
  location: { latitude: 0, longitude: 0, zoom: 10 },
  isFavorite: true,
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

const createStore = (favoriteOffers: Offer[] = []) =>
  configureStore({
    reducer: rootReducer,
    preloadedState: {
      user: { authorizationStatus: true, userEmail: 'test@test.ru', isAuthChecked: true },
      offers: { city: 'Paris', offers: [], favoriteOffers, isOffersDataLoading: false, error: null },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false, isOfferNotFound: false },
    } as Partial<State>,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        thunk: {
          extraArgument: { api } as ThunkExtraArgument,
        },
      }),
  });

describe('FavoritesPage', () => {
  it('должен показывать Nothing yet saved при пустом списке', async () => {
    const store = createStore([]);
    render(
      <Provider store={store}>
        <MemoryRouter>
          <FavoritesPage />
        </MemoryRouter>
      </Provider>
    );

    expect(await screen.findByText(/Nothing yet saved/i)).toBeInTheDocument();
  });

  it('должен показывать заголовок Saved listing при наличии избранных', async () => {
    const store = createStore([mockOffer]);
    render(
      <Provider store={store}>
        <MemoryRouter>
          <FavoritesPage />
        </MemoryRouter>
      </Provider>
    );

    expect(await screen.findByText(/Saved listing/i)).toBeInTheDocument();
  });
});
