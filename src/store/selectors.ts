import { createSelector } from '@reduxjs/toolkit';
import { State } from './root-reducer';
import { Offer } from '../types';

export const selectFavoriteOffers = createSelector(
  [(state: State) => state.offers.offers],
  (offers): Offer[] => offers.filter((offer) => offer.isFavorite)
);
