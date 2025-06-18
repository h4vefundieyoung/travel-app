import { configureStore } from "@reduxjs/toolkit"

import { appApi } from "../api/api"
import { authSlice } from "./slices/auth.slice";
import { httpListenerMiddleware } from "./middlewares/http-listener.middleware";
import { appStorage, type AppStorage } from "../storage";

const store = configureStore({
  reducer: { 
    auth: authSlice.reducer,
    [appApi.reducerPath]: appApi.reducer 
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: {
      extraArgument: {
        appStorage
      }
    }}).prepend(httpListenerMiddleware.middleware).concat(appApi.middleware)
});

type AppStore = typeof store;
type AppStoreExtraArgs = {
  appStorage: AppStorage
}

export { store, type AppStore, type AppStoreExtraArgs }