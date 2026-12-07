import { AppDispatch, RootState } from './index';
import { ThunkExtraArgument } from '../types';
import { LoginData, AuthInfo, Offer, Review } from '../types';
import { loadOffers, setOffersDataLoadingStatus } from './slices/offers-slice';
import { setAuthorizationStatus } from './slices/user-slice';
import { loadOffer, loadNearbyOffers, loadReviews, setOfferDataLoadingStatus } from './slices/offer-data-slice';

export const fetchOffersAction = () => async (
  dispatch: AppDispatch,
  _getState: () => RootState,
  { api }: ThunkExtraArgument
) => {
  dispatch(setOffersDataLoadingStatus(true));
  try {
    const { data } = await api.get<Offer[]>('/offers');
    dispatch(loadOffers(data));
  } catch (error) {
    void error;
  } finally {
    dispatch(setOffersDataLoadingStatus(false));
  }
};

export const loginAction = (loginData: LoginData) => async (
  dispatch: AppDispatch,
  _getState: () => RootState,
  { api }: ThunkExtraArgument
) => {
  try {
    const { data } = await api.post<AuthInfo>('/login', loginData);
    localStorage.setItem('six-cities-token', data.token);
    dispatch(setAuthorizationStatus(true));
  } catch (error) {
    void error;
    dispatch(setAuthorizationStatus(false));
  }
};

export const fetchOfferDataAction = (offerId: string) => async (
  dispatch: AppDispatch,
  _getState: () => RootState,
  { api }: ThunkExtraArgument
) => {
  dispatch(setOfferDataLoadingStatus(true));
  try {
    const [offerResponse, nearbyResponse, reviewsResponse] = await Promise.all([
      api.get<Offer>(`/offers/${offerId}`),
      api.get<Offer[]>(`/offers/${offerId}/nearby`),
      api.get<Review[]>(`/comments/${offerId}`)
    ]);

    dispatch(loadOffer(offerResponse.data));
    dispatch(loadNearbyOffers(nearbyResponse.data.slice(0, 3)));
    dispatch(loadReviews(reviewsResponse.data));
  } catch (error) {
    void error;
  } finally {
    dispatch(setOfferDataLoadingStatus(false));
  }
};

export const submitReviewAction = (offerId: string, reviewData: { comment: string; rating: number }) => async (
  dispatch: AppDispatch,
  getState: () => RootState,
  { api }: ThunkExtraArgument
) => {
  try {
    const { data } = await api.post<Review>(`/comments/${offerId}`, reviewData);
    const currentReviews = getState().offerData.reviews;
    dispatch(loadReviews([data, ...currentReviews]));
    return true;
  } catch (error) {
    void error;
    return false;
  }
};

export const checkAuthAction = () => (dispatch: AppDispatch) => {
  const token = localStorage.getItem('six-cities-token');
  if (token) {
    dispatch(setAuthorizationStatus(true));
  }
};

export const toggleFavoriteAction = (offerId: string, isFavorite: boolean) => async (
  dispatch: AppDispatch,
  getState: () => RootState,
  { api }: ThunkExtraArgument
) => {
  try {
    if (isFavorite) {
      await api.delete(`/favorite/${offerId}/1`);
    } else {
      await api.post(`/favorite/${offerId}/1`);
    }

    const offers = getState().offers.offers;
    const updatedOffers = offers.map((offer) =>
      offer.id === offerId ? { ...offer, isFavorite: !isFavorite } : offer
    );

    dispatch(loadOffers(updatedOffers));

    const currentOffer = getState().offerData.offer;
    if (currentOffer && currentOffer.id === offerId) {
      dispatch(loadOffer({ ...currentOffer, isFavorite: !isFavorite }));
    }

  } catch (error) {
    void error;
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

    dispatch(loadOffers(data));
  } catch (error) {
    void error;
  } finally {
    dispatch(setOffersDataLoadingStatus(false));
  }
};

