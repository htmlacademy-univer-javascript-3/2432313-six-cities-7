import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type UserState = {
  authorizationStatus: boolean;
  userEmail: string | null;
  isAuthChecked: boolean;
};

const initialState: UserState = {
  authorizationStatus: false,
  userEmail: null,
  isAuthChecked: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setAuthorizationStatus: (state, action: PayloadAction<boolean>) => {
      state.authorizationStatus = action.payload;
    },
    setUserEmail: (state, action: PayloadAction<string | null>) => {
      state.userEmail = action.payload;
    },
    setAuthChecked: (state, action: PayloadAction<boolean>) => {
      state.isAuthChecked = action.payload;
    },
  },
});

export const { setAuthorizationStatus, setUserEmail, setAuthChecked } = userSlice.actions;
export default userSlice.reducer;
