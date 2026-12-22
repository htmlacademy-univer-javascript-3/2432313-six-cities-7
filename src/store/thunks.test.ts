import { describe, it, expect, beforeEach } from 'vitest';
import MockAdapter from 'axios-mock-adapter';
import { configureMockStore } from '@jedmao/redux-mock-store';
import thunk from 'redux-thunk';
import { AnyAction } from 'redux';
import { api } from '../api';
import { fetchOffersAction, fetchOfferDataAction, submitReviewAction, logoutAction } from './thunks';
import { State } from './root-reducer';
import { Offer, Review } from '../types';

const mockApi = new MockAdapter(api);

const middlewares = [thunk.withExtraArgument({ api })];
const mockStore = configureMockStore<State>(middlewares);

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

describe('Async actions', () => {
  beforeEach(() => {
    mockApi.reset();
  });

  it('должен загрузить офферы и диспатчить loadOffers', async () => {
    const store = mockStore({
      offers: { city: 'Paris', offers: [], isOffersDataLoading: false },
      user: { authorizationStatus: false },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false },
    });

    mockApi.onGet('/offers').reply(200, [mockOffer]);

    await (store.dispatch(fetchOffersAction() as unknown as AnyAction) as unknown as Promise<void>);

    const actions = store.getActions();
    expect(actions[0].type).toBe('offers/setOffersDataLoadingStatus');
    expect(actions[1].type).toBe('offers/setError');
    expect(actions[2].type).toBe('offers/loadOffers');
    expect(actions[3].type).toBe('offers/setOffersDataLoadingStatus');
    expect(actions[2].payload).toEqual([mockOffer]);
  });

  it('должен загрузить данные для страницы оффера', async () => {
    const store = mockStore({
      offers: { city: 'Paris', offers: [], isOffersDataLoading: false },
      user: { authorizationStatus: false },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false },
    });

    mockApi.onGet('/offers/1').reply(200, mockOffer);
    mockApi.onGet('/offers/1/nearby').reply(200, [mockOffer]);
    mockApi.onGet('/comments/1').reply(200, [mockReview]);

    await (store.dispatch(fetchOfferDataAction('1') as unknown as AnyAction) as unknown as Promise<void>);

    const actions = store.getActions();
    expect(actions.some((a) => a.type === 'offerData/loadOffer')).toBe(true);
    expect(actions.some((a) => a.type === 'offerData/loadNearbyOffers')).toBe(true);
    expect(actions.some((a) => a.type === 'offerData/loadReviews')).toBe(true);
  });

  it('должен отправить отзыв и диспатчить loadReviews', async () => {
    const store = mockStore({
      offers: { city: 'Paris', offers: [], isOffersDataLoading: false },
      user: { authorizationStatus: true },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false },
    });

    const newReview = { comment: 'Great place', rating: 5 };
    mockApi.onPost('/comments/1').reply(201, mockReview);

    const result = await (store.dispatch(submitReviewAction('1', newReview) as unknown as AnyAction) as unknown as Promise<boolean>);

    const actions = store.getActions();
    expect(actions.some((a) => a.type === 'offerData/loadReviews')).toBe(true);
    expect(result).toBe(true);
  });

  it('должен вернуть false при ошибке отправки отзыва', async () => {
    const store = mockStore({
      offers: { city: 'Paris', offers: [], isOffersDataLoading: false },
      user: { authorizationStatus: true },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false },
    });

    mockApi.onPost('/comments/1').reply(400);

    const result = await (store.dispatch(submitReviewAction('1', { comment: 'bad', rating: 5 }) as unknown as AnyAction) as unknown as Promise<boolean>);

    expect(result).toBe(false);
  });

  it('logoutAction должен очистить токен и сбросить статус', () => {
    localStorage.setItem('six-cities-token', 'test');

    const store = mockStore({
      offers: { city: 'Paris', offers: [], isOffersDataLoading: false, error: null },
      user: { authorizationStatus: true, userEmail: 'test@test.ru' },
      offerData: { offer: null, nearbyOffers: [], reviews: [], isOfferDataLoading: false },
    });

    store.dispatch(logoutAction() as unknown as AnyAction);

    expect(localStorage.getItem('six-cities-token')).toBeNull();

    const actions = store.getActions();
    expect(actions.some((a) => a.type === 'user/setAuthorizationStatus')).toBe(true);
    expect(actions.some((a) => a.type === 'user/setUserEmail')).toBe(true);
  });

});
