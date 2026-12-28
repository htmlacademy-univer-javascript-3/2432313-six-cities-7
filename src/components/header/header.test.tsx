import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Header from './header';
import { rootReducer, State } from '../../store/root-reducer';
import { Offer } from '../../types';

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

const createStore = (state: Partial<State>) =>
  configureStore({
    reducer: rootReducer,
    preloadedState: state,
  });

const renderHeader = (state: Partial<State>) => {
  const store = createStore(state);
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<Header />} />
          <Route path="/login" element={<div>Login Page</div>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
};

describe('Header', () => {
  it('гость видит ссылку Sign in', () => {
    renderHeader({
      user: { authorizationStatus: false, userEmail: null, isAuthChecked: true },
      offers: { city: 'Paris', offers: [], favoriteOffers: [], isOffersDataLoading: false, error: null },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false, isOfferNotFound: false },
    });

    expect(screen.getByText(/Sign in/i)).toBeInTheDocument();
  });

  it('авторизованный видит email, счётчик и Sign out', () => {
    renderHeader({
      user: { authorizationStatus: true, userEmail: 'test@test.ru', isAuthChecked: true },
      offers: {
        city: 'Paris',
        offers: [mockOffer, { ...mockOffer, id: '2', isFavorite: false }],
        favoriteOffers: [mockOffer],
        isOffersDataLoading: false,
        error: null,
      },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false, isOfferNotFound: false },
    });

    expect(screen.getByText('test@test.ru')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText(/Sign out/i)).toBeInTheDocument();
  });

  it('показывает баннер ошибки, если error не null', () => {
    renderHeader({
      user: { authorizationStatus: false, userEmail: null, isAuthChecked: true },
      offers: { city: 'Paris', offers: [], favoriteOffers: [], isOffersDataLoading: false, error: 'Сервер недоступен' },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false, isOfferNotFound: false },
    });

    expect(screen.getByText('Сервер недоступен')).toBeInTheDocument();
  });
});
