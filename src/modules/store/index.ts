import { configureStore } from "@reduxjs/toolkit"

import { appApi } from "../api/api"
import { authSlice } from "./slices/auth.slice";

const store = configureStore({
  reducer: { 
    auth: authSlice.reducer,
    [appApi.reducerPath]: appApi.reducer 
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(appApi.middleware),
});

type AppStore = typeof store;

export { store, type AppStore }