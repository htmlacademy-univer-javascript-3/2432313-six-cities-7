import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import OfferPage from './offer-page';
import { rootReducer, State } from '../../store/root-reducer';
import { Offer } from '../../types';
import { ThunkExtraArgument } from '../../types';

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
  images: ['img.jpg'],
  bedrooms: 2,
  maxAdults: 4,
  goods: ['Wi-Fi'],
  host: { name: 'Host', avatarUrl: 'avatar.jpg', isPro: false },
  description: 'Description',
};

vi.mock('../../api', () => ({
  api: {
    get: vi.fn((url: string) => {
      if (url.startsWith('/offers/')) {
        if (url.endsWith('/nearby')) {
          return Promise.resolve({ data: [] });
        }
        return Promise.resolve({ data: mockOffer });
      }
      if (url.startsWith('/comments/')) {
        return Promise.resolve({ data: [] });
      }
      return Promise.resolve({ data: [] });
    }),
    post: vi.fn().mockResolvedValue({ data: {} }),
  },
}));

import { api } from '../../api';

const createStore = (state: Partial<State>) =>
  configureStore({
    reducer: rootReducer,
    preloadedState: state,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        thunk: {
          extraArgument: { api } as ThunkExtraArgument,
        },
      }),
  });

const renderOfferPage = (state: Partial<State>) => {
  const store = createStore(state);
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/offer/1']}>
        <Routes>
          <Route path="/offer/:id" element={<OfferPage />} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
};

describe('OfferPage', () => {
  it('должен показывать спиннер при загрузке', () => {
    renderOfferPage({
      user: { authorizationStatus: false, userEmail: null, isAuthChecked: true },
      offers: { city: 'Paris', offers: [], favoriteOffers: [], isOffersDataLoading: false, error: null },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: true, isOfferNotFound: false },
    });

    expect(document.querySelector('div[style*="animation"]')).toBeInTheDocument();
  });

  it('должен рендерить данные оффера', async () => {
    renderOfferPage({
      user: { authorizationStatus: false, userEmail: null, isAuthChecked: true },
      offers: { city: 'Paris', offers: [], favoriteOffers: [], isOffersDataLoading: false, error: null },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false, isOfferNotFound: false },
    });

    expect(await screen.findByText('Test offer')).toBeInTheDocument();
  });
});
