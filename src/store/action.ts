import { AppDispatch, RootState } from './index';
import { ThunkExtraArgument } from '../types';
import { Offer, AuthInfo, LoginData, Review, NewReview } from '../types';

export enum ActionType {
  ChangeCity = 'changeCity',
  LoadOffers = 'loadOffers',
  SetOffersDataLoadingStatus = 'setOffersDataLoadingStatus',
  SetAuthorizationStatus = 'setAuthorizationStatus',
  LoadOffer = 'loadOffer',
  LoadNearbyOffers = 'loadNearbyOffers',
  LoadReviews = 'loadReviews',
  SetOfferDataLoadingStatus = 'setOfferDataLoadingStatus',
}

export type SetAuthorizationStatusAction = {
  type: ActionType.SetAuthorizationStatus;
  payload: boolean;
};

export type SetOffersDataLoadingStatusAction = {
  type: ActionType.SetOffersDataLoadingStatus;
  payload: boolean;
};

export const setOffersDataLoadingStatus = (status: boolean): SetOffersDataLoadingStatusAction => ({
  type: ActionType.SetOffersDataLoadingStatus,
  payload: status,
});

export type ChangeCityAction = {
  type: ActionType.ChangeCity;
  payload: string;
};

export type LoadOffersAction = {
  type: ActionType.LoadOffers;
  payload: Offer[];
};

export type LoadOfferAction = { type: ActionType.LoadOffer; payload: Offer };
export type LoadNearbyOffersAction = { type: ActionType.LoadNearbyOffers; payload: Offer[] };
export type LoadReviewsAction = { type: ActionType.LoadReviews; payload: Review[] };
export type SetOfferDataLoadingStatusAction = { type: ActionType.SetOfferDataLoadingStatus; payload: boolean };

export type Action =
  | ChangeCityAction
  | LoadOffersAction
  | SetOffersDataLoadingStatusAction
  | SetAuthorizationStatusAction
  | LoadOfferAction
  | LoadNearbyOffersAction
  | LoadReviewsAction
  | SetOfferDataLoadingStatusAction;

export const changeCity = (city: string): ChangeCityAction => ({
  type: ActionType.ChangeCity,
  payload: city,
});

export const loadOffers = (offers: Offer[]): LoadOffersAction => ({
  type: ActionType.LoadOffers,
  payload: offers,
});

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

export const setAuthorizationStatus = (status: boolean): SetAuthorizationStatusAction => ({
  type: ActionType.SetAuthorizationStatus,
  payload: status,
});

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

export const checkAuthAction = () => (dispatch: AppDispatch) => {
  const token = localStorage.getItem('six-cities-token');

  if (token) {
    dispatch(setAuthorizationStatus(true));
  }
};

export const loadOffer = (offer: Offer): LoadOfferAction => ({ type: ActionType.LoadOffer, payload: offer });
export const loadNearbyOffers = (offers: Offer[]): LoadNearbyOffersAction => ({ type: ActionType.LoadNearbyOffers, payload: offers });
export const loadReviews = (reviews: Review[]): LoadReviewsAction => ({ type: ActionType.LoadReviews, payload: reviews });
export const setOfferDataLoadingStatus = (status: boolean): SetOfferDataLoadingStatusAction => ({ type: ActionType.SetOfferDataLoadingStatus, payload: status });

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

export const submitReviewAction = (offerId: string, reviewData: NewReview) => async (
  dispatch: AppDispatch,
  getState: () => RootState,
  { api }: ThunkExtraArgument
) => {
  try {
    const { data } = await api.post<Review>(`/comments/${offerId}`, reviewData);

    const currentReviews = getState().reviews;

    dispatch(loadReviews([data, ...currentReviews]));

    return true;
  } catch (error) {
    void error;
    return false;
  }
};
