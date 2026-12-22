import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Offer } from '../../types';

type OffersState = {
  city: string;
  offers: Offer[];
  isOffersDataLoading: boolean;
  error: string | null;
};

const initialState: OffersState = {
  city: 'Paris',
  offers: [],
  isOffersDataLoading: false,
  error: null,
};

const offersSlice = createSlice({
  name: 'offers',
  initialState,
  reducers: {
    changeCity: (state, action: PayloadAction<string>) => {
      state.city = action.payload;
    },
    loadOffers: (state, action: PayloadAction<Offer[]>) => {
      state.offers = action.payload;
    },
    setOffersDataLoadingStatus: (state, action: PayloadAction<boolean>) => {
      state.isOffersDataLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { changeCity, loadOffers, setOffersDataLoadingStatus, setError } = offersSlice.actions;
export default offersSlice.reducer;
