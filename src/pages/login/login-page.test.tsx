import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import LoginPage from './login-page';
import { rootReducer, State } from '../../store/root-reducer';

const createStore = () =>
  configureStore({
    reducer: rootReducer,
    preloadedState: {
      user: { authorizationStatus: false, userEmail: null, isAuthChecked: true },
      offers: { city: 'Paris', offers: [], favoriteOffers: [], isOffersDataLoading: false, error: null },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false, isOfferNotFound: false },
    } as Partial<State>,
  });

describe('LoginPage', () => {
  it('должен отрисовывать форму входа', () => {
    const store = createStore();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByRole('heading', { name: /Sign in/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Password/i)).toBeInTheDocument();
  });
});
