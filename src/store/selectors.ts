import { createSelector } from '@reduxjs/toolkit';
import { State } from './root-reducer';
import { Offer } from '../types';

export const selectFavoriteOffers = createSelector(
  [(state: State) => state.offers.favoriteOffers],
  (offers): Offer[] => offers
);
