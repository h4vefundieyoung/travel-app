import {
  isAsyncThunkAction,
  createListenerMiddleware,
} from "@reduxjs/toolkit";
import { toast } from "react-toastify";

import { removeCredentials } from "../slices/auth.slice";
import { httpStatus } from "~/app/types/enums";
import { isRejectedRequestPayload } from "~/app/types/typeguards";
import { storageKeys } from "~/app/types/enums";
import type { AppStoreExtraArgs } from "..";
import { appStorage } from "~/modules/storage";
import type { AppRootState, AppDispatch } from "~/app/types";


const httpListenerMiddleware = createListenerMiddleware({ extra: { appStorage }});
const typedStartListening = httpListenerMiddleware.startListening.withTypes<
  AppRootState,
  AppDispatch,
  AppStoreExtraArgs
>();

typedStartListening({
  matcher: isAsyncThunkAction,
  effect: async (action, { dispatch, extra: { appStorage } }) => {
    const { payload } = action;

    if(isRejectedRequestPayload(payload)) {
      if (payload.status === httpStatus.UNAUTHORIZED) {
        dispatch(removeCredentials());
        appStorage.removeItem(storageKeys.AUTH);
      }

      const toastErrorMessage = payload.data.message || "Something went really wrong";
      
      toast(toastErrorMessage, { type: "error", position: "bottom-left", hideProgressBar: true });
    }
  },
});

export { httpListenerMiddleware };
