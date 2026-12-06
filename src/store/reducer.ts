import { Offer } from '../types';
import { Action, ActionType } from './action';

export type State = {
  city: string;
  offers: Offer[];
  isOffersDataLoading: boolean;
  authorizationStatus: boolean;
};

export const initialState: State = {
  city: 'Paris',
  offers: [],
  isOffersDataLoading: false,
  authorizationStatus: false,
};

export const reducer = (state: State = initialState, action: Action): State => {
  switch (action.type) {
    case ActionType.ChangeCity:
      return { ...state, city: action.payload };
    case ActionType.LoadOffers:
      return { ...state, offers: action.payload };
    case ActionType.SetOffersDataLoadingStatus:
      return { ...state, isOffersDataLoading: action.payload };
    case ActionType.SetAuthorizationStatus:
      return { ...state, authorizationStatus: action.payload };
    default:
      return state;
  }
};
