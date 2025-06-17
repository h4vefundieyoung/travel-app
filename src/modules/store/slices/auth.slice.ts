import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { UserDto } from '~/app/types';

type AuthState = {
  token: string | null;
  user: UserDto | null;
};

const initialState = { user: null, token: null } as AuthState;

const authSlice = createSlice({
  name: 'auth',
  initialState,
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
    removeCredentials: () => ({ user: null, token: null })
  },
})

const { setCredentials, removeCredentials } = authSlice.actions

export { authSlice, setCredentials, removeCredentials }