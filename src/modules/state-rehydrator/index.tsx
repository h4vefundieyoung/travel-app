import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { storageKeys, routes } from "~/app/types/enums";
import { appStorage } from "~/modules/storage";
import { useAppDispatch } from "~/common/hooks";
import { authApi } from "../api/auth.api";
import { setCredentials, removeCredentials } from "../store/slices/auth.slice";
import { isUserAuth } from "~/app/types";


const AppStateRehydrator = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  
  useEffect(() => {
    const rehydration = appStorage.getItem(storageKeys.AUTH);
    
    const cleanStoreAuth = () => {
      dispatch(removeCredentials())
      navigate(routes.SIGN_IN);
    };

    if (rehydration) {
      try {
        const credentials = JSON.parse(rehydration);

        if (isUserAuth(credentials)) {
          dispatch(setCredentials({ ...credentials, user: null }));
          dispatch(authApi.endpoints.getCurrentUser.initiate())
          .then(({ data }) => {
            if (data) {
              dispatch(setCredentials({...credentials, user: data }));
              navigate(routes.ROOT);
            } else {
              cleanStoreAuth();
            }
          })
          .catch(cleanStoreAuth)
        } else {
          cleanStoreAuth();
        }
      } catch {
        cleanStoreAuth();
      }
    } else {
      navigate(routes.SIGN_IN);
    }
  }, [dispatch, navigate]);

  return null
}

export { AppStateRehydrator }