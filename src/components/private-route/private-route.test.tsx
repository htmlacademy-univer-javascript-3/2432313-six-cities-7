import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

import PrivateRoute from './private-route';
import { rootReducer } from '../../store/root-reducer';
import { State } from '../../store/root-reducer';

const createMockStore = (authorizationStatus: boolean) => {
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

describe('PrivateRoute', () => {
  it('должен рендерить дочерний компонент, если пользователь авторизован', () => {
    const store = createMockStore(true);

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/private']}>
          <Routes>
            <Route
              path="/private"
              element={
                <PrivateRoute>
                  <div>Private Content</div>
                </PrivateRoute>
              }
            />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Private Content')).toBeInTheDocument();
  });

  it('должен перенаправить на /login, если пользователь не авторизован', () => {
    const store = createMockStore(false);

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/private']}>
          <Routes>
            <Route
              path="/private"
              element={
                <PrivateRoute>
                  <div>Private Content</div>
                </PrivateRoute>
              }
            />
            <Route path="/login" element={<div>Login Page</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Login Page')).toBeInTheDocument();
    expect(screen.queryByText('Private Content')).not.toBeInTheDocument();
  });
});
