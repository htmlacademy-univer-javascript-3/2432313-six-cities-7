import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Offer } from '../../types';

type OffersState = {
  city: string;
  offers: Offer[];
  isOffersDataLoading: boolean;
};

const initialState: OffersState = {
  city: 'Paris',
  offers: [],
  isOffersDataLoading: false,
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
  },
});

export const { changeCity, loadOffers, setOffersDataLoadingStatus } = offersSlice.actions;
export default offersSlice.reducer;
