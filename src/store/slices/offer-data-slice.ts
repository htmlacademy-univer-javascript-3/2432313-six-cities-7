import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Offer, Review } from '../../types';

type OfferDataState = {
  offer: Offer | null;
  nearbyOffers: Offer[];
  reviews: Review[];
  isOfferDataLoading: boolean;
};

const initialState: OfferDataState = {
  offer: null,
  nearbyOffers: [],
  reviews: [],
  isOfferDataLoading: false,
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
  },
});

export const { loadOffer, loadNearbyOffers, loadReviews, setOfferDataLoadingStatus } = offerDataSlice.actions;
export default offerDataSlice.reducer;
