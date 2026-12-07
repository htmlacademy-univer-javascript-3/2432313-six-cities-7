import { Offer, Review } from '../types';
import { Action, ActionType } from './action';

export type State = {
  city: string;
  offers: Offer[];
  isOffersDataLoading: boolean;
  authorizationStatus: boolean;

  offer: Offer | null;
  nearbyOffers: Offer[];
  reviews: Review[];
  isOfferDataLoading: boolean;
};

export const initialState: State = {
  city: 'Paris',
  offers: [],
  isOffersDataLoading: false,
  authorizationStatus: false,
  offer: null,
  nearbyOffers: [],
  reviews: [],
  isOfferDataLoading: false,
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
    case ActionType.LoadOffer:
      return { ...state, offer: action.payload };
    case ActionType.LoadNearbyOffers:
      return { ...state, nearbyOffers: action.payload };
    case ActionType.LoadReviews:
      return { ...state, reviews: action.payload };
    case ActionType.SetOfferDataLoadingStatus:
      return { ...state, isOfferDataLoading: action.payload };
    default:
      return state;
  }
};
