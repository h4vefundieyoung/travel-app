import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { UserDto } from '~/app/types';

type AuthState = {
  token: string | null;
  user: UserDto | null;
};

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, token: null } as AuthState,
  reducers: {
    setCredentials: (
      state,
      {
        payload: { user, token },
      }: PayloadAction<AuthState>,
    ) => {
      state.user = user;
      state.token = token;
    },
  },
})

const { setCredentials } = authSlice.actions

export { authSlice, setCredentials }