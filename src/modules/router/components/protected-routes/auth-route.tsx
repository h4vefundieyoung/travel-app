import { Outlet, Navigate } from "react-router-dom";

import { useSelectUserAuth } from "~/common/hooks";
import { routes } from "~/app/types/enums";

interface AuthRouteProps {
  shouldBeAuthorized?: true;
}

const AuthRoute = ({ shouldBeAuthorized } : AuthRouteProps) => {
  const { token } = useSelectUserAuth();
  
  const isValidState = token && shouldBeAuthorized || !token && !shouldBeAuthorized;
  const route = shouldBeAuthorized ? routes.SIGN_IN : routes.ROOT;
  
  return isValidState ? <Outlet /> : <Navigate to={route} replace />
}

export { AuthRoute }