import { AppDispatch, RootState } from './index';
import { ThunkExtraArgument } from '../types';
import { Offer, AuthInfo, LoginData } from '../types';

export enum ActionType {
  ChangeCity = 'changeCity',
  LoadOffers = 'loadOffers',
  SetOffersDataLoadingStatus = 'setOffersDataLoadingStatus',
  SetAuthorizationStatus = 'setAuthorizationStatus',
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

export type Action =
  | ChangeCityAction
  | LoadOffersAction
  | SetOffersDataLoadingStatusAction
  | SetAuthorizationStatusAction;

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
