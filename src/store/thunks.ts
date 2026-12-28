import { AppDispatch, RootState } from './index';
import { ThunkExtraArgument } from '../types';
import { LoginData, AuthInfo, Offer, Review } from '../types';
import {
  loadOffers,
  loadFavoriteOffers,
  setError,
  setOffersDataLoadingStatus,
  updateOffer,
} from './slices/offers-slice';
import { setAuthChecked, setAuthorizationStatus, setUserEmail } from './slices/user-slice';
import {
  loadOffer,
  loadNearbyOffers,
  loadReviews,
  setOfferDataLoadingStatus,
  setOfferNotFound,
} from './slices/offer-data-slice';

export const fetchOffersAction = () => async (
  dispatch: AppDispatch,
  _getState: () => RootState,
  { api }: ThunkExtraArgument
) => {
  dispatch(setOffersDataLoadingStatus(true));
  dispatch(setError(null));
  try {
    const { data } = await api.get<Offer[]>('/offers');
    dispatch(loadOffers(data));
  } catch (error) {
    dispatch(setError('Сервер недоступен. Попробуйте позже.'));
  } finally {
    dispatch(setOffersDataLoadingStatus(false));
  }
};

export const loginAction = (loginData: LoginData) => async (
  dispatch: AppDispatch,
  _getState: () => RootState,
  { api }: ThunkExtraArgument
) => {
  dispatch(setError(null));
  try {
    const { data } = await api.post<AuthInfo>('/login', loginData);
    localStorage.setItem('six-cities-token', data.token);
    dispatch(setAuthorizationStatus(true));
    dispatch(setUserEmail(data.email));
  } catch (error) {
    dispatch(setError('Неверный email или пароль.'));
    dispatch(setAuthorizationStatus(false));
  }
};

export const fetchOfferDataAction = (offerId: string) => async (
  dispatch: AppDispatch,
  _getState: () => RootState,
  { api }: ThunkExtraArgument
) => {
  dispatch(setOfferDataLoadingStatus(true));
  dispatch(setError(null));
  dispatch(setOfferNotFound(false));
  try {
    const [offerResponse, nearbyResponse, reviewsResponse] = await Promise.all([
      api.get<Offer>(`/offers/${offerId}`),
      api.get<Offer[]>(`/offers/${offerId}/nearby`),
      api.get<Review[]>(`/comments/${offerId}`),
    ]);

    dispatch(loadOffer(offerResponse.data));
    dispatch(loadNearbyOffers(nearbyResponse.data.slice(0, 3)));

    const sortedReviews = [...reviewsResponse.data].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    dispatch(loadReviews(sortedReviews));
  } catch (error) {
    dispatch(setOfferNotFound(true));
    dispatch(setError('Не удалось загрузить данные предложения.'));
  } finally {
    dispatch(setOfferDataLoadingStatus(false));
  }
};

export const submitReviewAction = (
  offerId: string,
  reviewData: { comment: string; rating: number }
) => async (
  dispatch: AppDispatch,
  getState: () => RootState,
  { api }: ThunkExtraArgument
) => {
  try {
    const { data } = await api.post<Review>(`/comments/${offerId}`, reviewData);
    const currentReviews = getState().offerData.reviews;
    dispatch(loadReviews([data, ...currentReviews]));
    dispatch(setError(null));
    return true;
  } catch (error) {
    dispatch(setError('Не удалось отправить отзыв. Попробуйте позже.'));
    return false;
  }
};

export const checkAuthAction = () => async (
  dispatch: AppDispatch,
  _getState: () => RootState,
  { api }: ThunkExtraArgument
) => {
  dispatch(setAuthChecked(false));
  const token = localStorage.getItem('six-cities-token');
  if (!token) {
    dispatch(setAuthChecked(true));
    return;
  }
  try {
    const { data } = await api.get<AuthInfo>('/login');
    dispatch(setAuthorizationStatus(true));
    dispatch(setUserEmail(data.email));
  } catch (error) {
    dispatch(setAuthorizationStatus(false));
    localStorage.removeItem('six-cities-token');
  } finally {
    dispatch(setAuthChecked(true));
  }
};

export const toggleFavoriteAction = (offerId: string, isFavorite: boolean) => async (
  dispatch: AppDispatch,
  getState: () => RootState,
  { api }: ThunkExtraArgument
) => {
  dispatch(setError(null));
  try {
    if (isFavorite) {
      await api.post(`/favorite/${offerId}/0`);
    } else {
      await api.post(`/favorite/${offerId}/1`);
    }

    const offers = getState().offers.offers;
    const favoriteOffers = getState().offers.favoriteOffers;
    const currentOffer = favoriteOffers.find((offer) => offer.id === offerId)
      ?? offers.find((offer) => offer.id === offerId);

    await new Promise((resolve) => setTimeout(resolve, 0));

    if (currentOffer) {
      const updatedOffer = { ...currentOffer, isFavorite: !isFavorite };
      dispatch(updateOffer(updatedOffer));
    }

    if (currentOffer) {
      const updatedFavorites = isFavorite
        ? favoriteOffers.filter((offer) => offer.id !== offerId)
        : [...favoriteOffers, { ...currentOffer, isFavorite: true }];
      dispatch(loadFavoriteOffers(updatedFavorites));
    }

    const offerData = getState().offerData.offer;
    if (offerData && offerData.id === offerId) {
      dispatch(loadOffer({ ...offerData, isFavorite: !isFavorite }));
    }
  } catch (error) {
    dispatch(setError('Не удалось изменить избранное.'));
  }
};

export const fetchFavoriteOffersAction = () => async (
  dispatch: AppDispatch,
  _getState: () => RootState,
  { api }: ThunkExtraArgument
) => {
  dispatch(setOffersDataLoadingStatus(true));
  try {
    const { data } = await api.get<Offer[]>('/favorite');
    dispatch(loadFavoriteOffers(data));
  } catch (error) {
    dispatch(setError('Не удалось загрузить избранное.'));
  } finally {
    dispatch(setOffersDataLoadingStatus(false));
  }
};

export const logoutAction = () => (dispatch: AppDispatch) => {
  localStorage.removeItem('six-cities-token');
  dispatch(setAuthorizationStatus(false));
  dispatch(setUserEmail(null));
};
