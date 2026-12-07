import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type UserState = {
  authorizationStatus: boolean;
};

const initialState: UserState = {
  authorizationStatus: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setAuthorizationStatus: (state, action: PayloadAction<boolean>) => {
      state.authorizationStatus = action.payload;
    },
  },
});

export const { setAuthorizationStatus } = userSlice.actions;
export default userSlice.reducer;
