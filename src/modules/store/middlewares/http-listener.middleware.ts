import { toast } from "react-toastify";
import {
  isRejectedWithValue,
  createListenerMiddleware,
} from "@reduxjs/toolkit";

import { isRejectedRequestPayload } from "~/app/types/typeguards";
import type { AppRootState, AppDispatch } from "~/app/types";
import { removeCredentials } from "../slices/auth.slice";
import { httpStatus } from "~/app/types/enums";
import { storageKeys } from "~/app/types/enums";
import { appStorage } from "~/modules/storage";
import type { AppStoreExtraArgs } from "..";



const httpListenerMiddleware = createListenerMiddleware({ extra: { appStorage }});
const typedStartListening = httpListenerMiddleware.startListening.withTypes<
  AppRootState,
  AppDispatch,
  AppStoreExtraArgs
>();

typedStartListening({
  matcher: isRejectedWithValue,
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
