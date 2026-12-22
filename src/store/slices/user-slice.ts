import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type UserState = {
  authorizationStatus: boolean;
  userEmail: string | null;
};

const initialState: UserState = {
  authorizationStatus: false,
  userEmail: null,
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
  },
});

export const { setAuthorizationStatus, setUserEmail } = userSlice.actions;
export default userSlice.reducer;
