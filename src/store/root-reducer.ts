import { combineReducers } from '@reduxjs/toolkit';
import offersReducer from './slices/offers-slice';
import userReducer from './slices/user-slice';
import offerDataReducer from './slices/offer-data-slice';

export const rootReducer = combineReducers({
  offers: offersReducer,
  user: userReducer,
  offerData: offerDataReducer,
});

export type State = ReturnType<typeof rootReducer>;
