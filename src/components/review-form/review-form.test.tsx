import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ReviewForm from './review-form';
import { rootReducer } from '../../store/root-reducer';
import { State } from '../../store/root-reducer';

const createStore = () =>
  configureStore({
    reducer: rootReducer,
    preloadedState: {
      user: { authorizationStatus: true, userEmail: 'test@test.ru', isAuthChecked: true },
      offers: { city: 'Paris', offers: [], favoriteOffers: [], isOffersDataLoading: false, error: null },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false, isOfferNotFound: false },
    } as Partial<State>,
  });

const renderForm = () => {
  const store = createStore();
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/offer/1']}>
          <Routes>
            <Route path="/offer/:id" element={<ReviewForm />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    ),
  };
};

describe('ReviewForm', () => {
  it('кнопка Submit должна быть неактивна, пока не выбран рейтинг и не введено 50+ символов', () => {
    renderForm();

    const submitBtn = screen.getByRole('button', { name: /Submit/i });
    expect(submitBtn).toBeDisabled();

    const starInput = document.getElementById('5-stars') as HTMLInputElement;
    fireEvent.click(starInput);

    const textarea = screen.getByPlaceholderText(/Tell how was your stay/i);
    fireEvent.change(textarea, { target: { value: 'Too short' } });

    expect(submitBtn).toBeDisabled();

    fireEvent.change(textarea, { target: { value: 'a'.repeat(51) } });

    expect(submitBtn).not.toBeDisabled();
  });
});
