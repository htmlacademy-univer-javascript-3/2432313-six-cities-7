import { describe, it, expect } from 'vitest';
import offersReducer, { changeCity, loadOffers, setOffersDataLoadingStatus, setError, updateOffer, loadFavoriteOffers } from './offers-slice';
import userReducer, { setAuthorizationStatus, setUserEmail, setAuthChecked } from './user-slice';
import offerDataReducer, { loadOffer, loadNearbyOffers, loadReviews, setOfferDataLoadingStatus, setOfferNotFound } from './offer-data-slice';
import { Offer, Review } from '../../types';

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
  images: [],
  bedrooms: 2,
  maxAdults: 4,
  goods: ['Wi-Fi'],
  host: { name: 'Host', avatarUrl: 'avatar.jpg', isPro: false },
  description: 'Description',
};

const mockReview: Review = {
  id: 'r1',
  date: '2023-01-01',
  user: { name: 'User', avatarUrl: 'avatar.jpg', isPro: false },
  comment: 'Great place',
  rating: 5,
};

describe('offersSlice', () => {
  const initialState = {
    city: 'Paris',
    offers: [],
    favoriteOffers: [],
    isOffersDataLoading: false,
    error: null,
  };

  it('должен вернуть начальное состояние при неизвестном экшене', () => {
    const result = offersReducer(undefined, { type: '' });
    expect(result).toEqual(initialState);
  });

  it('должен изменить город при вызове changeCity', () => {
    const result = offersReducer(initialState, changeCity('Amsterdam'));
    expect(result.city).toBe('Amsterdam');
  });

  it('должен загрузить офферы при вызове loadOffers', () => {
    const result = offersReducer(initialState, loadOffers([mockOffer]));
    expect(result.offers).toEqual([mockOffer]);
    expect(result.offers).toHaveLength(1);
  });

  it('должен изменить статус загрузки при вызове setOffersDataLoadingStatus', () => {
    const result = offersReducer(initialState, setOffersDataLoadingStatus(true));
    expect(result.isOffersDataLoading).toBe(true);
  });

  it('должен установить ошибку при вызове setError', () => {
    const result = offersReducer(initialState, setError('Ошибка'));
    expect(result.error).toBe('Ошибка');
  });

  it('должен обновить оффер при вызове updateOffer', () => {
    const stateWithOffer = { ...initialState, offers: [mockOffer] };
    const updated = { ...mockOffer, isFavorite: true };
    const result = offersReducer(stateWithOffer, updateOffer(updated));
    expect(result.offers[0]).toEqual(updated);
  });

  it('должен загрузить избранные при вызове loadFavoriteOffers', () => {
    const result = offersReducer(initialState, loadFavoriteOffers([mockOffer]));
    expect(result.favoriteOffers).toEqual([mockOffer]);
  });
});

describe('userSlice', () => {
  const initialState = {
    authorizationStatus: false,
    userEmail: null,
    isAuthChecked: false,
  };

  it('должен вернуть начальное состояние при неизвестном экшене', () => {
    const result = userReducer(undefined, { type: '' });
    expect(result).toEqual(initialState);
  });

  it('должен изменить статус авторизации на true', () => {
    const result = userReducer(initialState, setAuthorizationStatus(true));
    expect(result.authorizationStatus).toBe(true);
  });

  it('должен установить userEmail', () => {
    const result = userReducer(initialState, setUserEmail('test@test.ru'));
    expect(result.userEmail).toBe('test@test.ru');
  });

  it('должен установить isAuthChecked', () => {
    const result = userReducer(initialState, setAuthChecked(true));
    expect(result.isAuthChecked).toBe(true);
  });
});

describe('offerDataSlice', () => {
  const initialState = {
    offer: null,
    nearbyOffers: [],
    reviews: [],
    isOfferDataLoading: false,
    isOfferNotFound: false,
  };

  it('должен вернуть начальное состояние при неизвестном экшене', () => {
    const result = offerDataReducer(undefined, { type: '' });
    expect(result).toEqual(initialState);
  });

  it('должен загрузить оффер при вызове loadOffer', () => {
    const result = offerDataReducer(initialState, loadOffer(mockOffer));
    expect(result.offer).toEqual(mockOffer);
  });

  it('должен загрузить соседние офферы при вызове loadNearbyOffers', () => {
    const result = offerDataReducer(initialState, loadNearbyOffers([mockOffer]));
    expect(result.nearbyOffers).toEqual([mockOffer]);
  });

  it('должен загрузить отзывы при вызове loadReviews', () => {
    const result = offerDataReducer(initialState, loadReviews([mockReview]));
    expect(result.reviews).toEqual([mockReview]);
  });

  it('должен изменить статус загрузки при вызове setOfferDataLoadingStatus', () => {
    const result = offerDataReducer(initialState, setOfferDataLoadingStatus(true));
    expect(result.isOfferDataLoading).toBe(true);
  });

  it('должен установить isOfferNotFound при вызове setOfferNotFound', () => {
    const result = offerDataReducer(initialState, setOfferNotFound(true));
    expect(result.isOfferNotFound).toBe(true);
  });
});
