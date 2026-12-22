import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';

import PlaceCard from './place-card/place-card';
import Review from './review/review';
import MainEmpty from './main-empty/main-empty';
import Spinner from './spinner/spinner';
import ReviewsList from './reviews-list/reviews-list';
import SortingOptions from './sorting-options/sorting-options';

import { Offer, Review as ReviewType } from '../types';

import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { rootReducer } from '../store/root-reducer';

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

const mockReview: ReviewType = {
  id: 'r1',
  date: '2019-05-08T14:13:56.569Z',
  user: { name: 'Max', avatarUrl: 'img/avatar-max.jpg', isPro: false },
  comment: 'A quiet cozy and picturesque...',
  rating: 4,
};

describe('Простые компоненты', () => {
  const store = configureStore({
    reducer: rootReducer,
  });

  it('PlaceCard должен корректно отрисовывать данные оффера', () => {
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

  it('Review должен отрисовывать данные отзыва', () => {
    render(
      <BrowserRouter>
        <Review review={mockReview} />
      </BrowserRouter>
    );

    expect(screen.getByText(/Max/i)).toBeInTheDocument();
    expect(screen.getByText(/A quiet cozy/i)).toBeInTheDocument();
    expect(screen.getByText(/May 2019/i)).toBeInTheDocument();
  });

  it('MainEmpty должен отрисовывать сообщение и название города', () => {
    render(<MainEmpty city="Paris" />);

    expect(screen.getByText(/No places to stay available/i)).toBeInTheDocument();
    expect(screen.getByText(/Paris/i)).toBeInTheDocument();
  });

  it('Spinner должен отрисовываться без ошибок', () => {
    const { container } = render(<Spinner />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('ReviewsList должен отрисовывать список отзывов и их количество', () => {
    render(<ReviewsList reviews={[mockReview, { ...mockReview, id: 'r2' }]} />);

    expect(screen.getByText(/Reviews/i)).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getAllByText(/Max/i)).toHaveLength(2);
  });

  it('SortingOptions должен отрисовывать варианты сортировки', () => {
    const onSortingChange = () => {};
    render(<SortingOptions currentSorting="Popular" onSortingChange={onSortingChange} />);

    const options = document.querySelectorAll('.places__option');
    expect(options).toHaveLength(4);

    expect(screen.getByText(/Price: low to high/i)).toBeInTheDocument();
    expect(screen.getByText(/Price: high to low/i)).toBeInTheDocument();
    expect(screen.getByText(/Top rated first/i)).toBeInTheDocument();

    expect(screen.getAllByText(/Popular/i)).toHaveLength(2);
  });
});
