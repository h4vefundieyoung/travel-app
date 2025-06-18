import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { storageKeys, routes } from "~/app/types/enums";
import { appStorage } from "~/modules/storage";
import { useAppDispatch } from "~/common/hooks";
import { authApi } from "../api/auth.api";
import { setCredentials, removeCredentials } from "../store/slices/auth.slice";

interface AppStateRehydatorProps {
  onRehydrationDone: () => void;
}

const AppStateRehydrator = ({ onRehydrationDone }: AppStateRehydatorProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  
  useEffect(() => {
    const token = appStorage.getItem(storageKeys.AUTH);
    
    const cleanStoreAuth = () => {
      dispatch(removeCredentials());
      onRehydrationDone();
      navigate(routes.SIGN_IN);
    };

    if (token) {
      dispatch(setCredentials({ token, user: null }));
      dispatch(authApi.endpoints.getCurrentUser.initiate())
      .then(({ data }) => {
        if (data) {
          dispatch(setCredentials({ token, user: data }));
          onRehydrationDone();
        } else {
          cleanStoreAuth();
        }
      })
    } else {
      navigate(routes.SIGN_IN);
      onRehydrationDone()
    }
  }, []);

  return null
}

export { AppStateRehydrator }