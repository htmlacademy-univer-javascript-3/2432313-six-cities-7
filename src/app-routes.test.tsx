import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import AppRoutes from './app-routes';
import { rootReducer } from './store/root-reducer';
import { State } from './store/root-reducer';

const createMockStore = (authorizationStatus = false) => {
  const preloadedState: Partial<State> = {
    user: { authorizationStatus, userEmail: null, isAuthChecked: true },
    offers: { city: 'Paris', offers: [], favoriteOffers: [], isOffersDataLoading: false, error: null },
    offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false, isOfferNotFound: false },
  };

  return configureStore({
    reducer: rootReducer,
    preloadedState,
  });
};

describe('Маршрутизация', () => {
  it('должен отрисовать главную страницу по маршруту /', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/']}>
          <AppRoutes />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText(/Cities/i)).toBeInTheDocument();
  });

  it('должен отрисовать страницу логина по маршруту /login', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/login']}>
          <AppRoutes />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByRole('heading', { name: /Sign in/i })).toBeInTheDocument();
  });

  it('должен перенаправить с /favorites на /login, если пользователь не авторизован', () => {
    const store = createMockStore(false);
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/favorites']}>
          <AppRoutes />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByRole('heading', { name: /Sign in/i })).toBeInTheDocument();
  });

  it('должен отрисовать страницу 404 для несуществующего маршрута', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/non-existent-path']}>
          <AppRoutes />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText(/404 Not Found/i)).toBeInTheDocument();
  });
});
