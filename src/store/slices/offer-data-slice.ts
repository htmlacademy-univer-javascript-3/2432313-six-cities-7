import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Offer, Review } from '../../types';

type OfferDataState = {
  offer: Offer | null;
  nearbyOffers: Offer[];
  reviews: Review[];
  isOfferDataLoading: boolean;
  isOfferNotFound: boolean;
};

const initialState: OfferDataState = {
  offer: null,
  nearbyOffers: [],
  reviews: [],
  isOfferDataLoading: false,
  isOfferNotFound: false,
};

const offerDataSlice = createSlice({
  name: 'offerData',
  initialState,
  reducers: {
    loadOffer: (state, action: PayloadAction<Offer>) => {
      state.offer = action.payload;
    },
    loadNearbyOffers: (state, action: PayloadAction<Offer[]>) => {
      state.nearbyOffers = action.payload;
    },
    loadReviews: (state, action: PayloadAction<Review[]>) => {
      state.reviews = action.payload;
    },
    setOfferDataLoadingStatus: (state, action: PayloadAction<boolean>) => {
      state.isOfferDataLoading = action.payload;
    },
    setOfferNotFound: (state, action: PayloadAction<boolean>) => {
      state.isOfferNotFound = action.payload;
    },
  },
});

export const {
  loadOffer,
  loadNearbyOffers,
  loadReviews,
  setOfferDataLoadingStatus,
  setOfferNotFound,
} = offerDataSlice.actions;

export default offerDataSlice.reducer;
