import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import NotFoundPage from './not-found-page';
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

describe('NotFoundPage', () => {
  it('должен отрисовывать текст 404 и ссылку на главную', () => {
    const store = createStore();
    render(
      <Provider store={store}>
        <MemoryRouter>
          <NotFoundPage />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText(/404 Not Found/i)).toBeInTheDocument();
    expect(screen.getByText(/Вернуться на главную/i)).toBeInTheDocument();
  });
});
