import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { BrowserRouter, MemoryRouter, Route, Routes } from 'react-router-dom';
import PlaceCard from './place-card';
import { rootReducer, State } from '../../store/root-reducer';
import { Offer } from '../../types';

const mockOffer: Offer = {
  id: '1',
  title: 'Beautiful & luxurious apartment at great location',
  type: 'apartment',
  price: 120,
  city: { name: 'Amsterdam', location: { latitude: 52.37, longitude: 4.89, zoom: 10 } },
  location: { latitude: 52.39, longitude: 4.85, zoom: 16 },
  isFavorite: false,
  isPremium: true,
  rating: 4.8,
  previewImage: 'img/apartment-01.jpg',
  images: [],
  bedrooms: 3,
  maxAdults: 4,
  goods: ['Wi-Fi'],
  host: { name: 'Angelina', avatarUrl: 'img/avatar-angelina.jpg', isPro: true },
  description: 'Description',
};

const createStore = (auth: boolean) =>
  configureStore({
    reducer: rootReducer,
    preloadedState: {
      user: { authorizationStatus: auth, userEmail: auth ? 'test@test.ru' : null, isAuthChecked: true },
      offers: { city: 'Paris', offers: [], favoriteOffers: [], isOffersDataLoading: false, error: null },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false, isOfferNotFound: false },
    } as Partial<State>,
  });

describe('PlaceCard — взаимодействие', () => {
  it('при клике на избранное неавторизованный пользователь перенаправляется на /login', () => {
    const store = createStore(false);

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/']}>
          <Routes>
            <Route path="/" element={<PlaceCard offer={mockOffer} />} />
            <Route path="/login" element={<div>Login Page</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    const bookmarkBtn = screen.getByRole('button', { name: /To bookmarks/i });
    fireEvent.click(bookmarkBtn);

    expect(screen.getByText('Login Page')).toBeInTheDocument();
  });
  it('должен корректно отрисовывать данные оффера', () => {
    const store = createStore(false);

    render(
      <Provider store={store}>
        <BrowserRouter>
          <PlaceCard offer={mockOffer} />
        </BrowserRouter>
      </Provider>
    );

    expect(screen.getByText(/Beautiful & luxurious apartment/i)).toBeInTheDocument();
    expect(screen.getByText(/€120/)).toBeInTheDocument();
    expect(screen.getByText(/Premium/i)).toBeInTheDocument();

    const typeElement = screen.getByText('Apartment', { selector: '.place-card__type' });
    expect(typeElement).toBeInTheDocument();
  });
});
