import { Outlet, Navigate } from "react-router-dom";

import { useSelectUserAuth } from "~/common/hooks";
import { routes } from "~/app/types/enums";

interface ProtectedRouteProps {
  shouldBeAuthorized?: boolean;
}

const { SIGN_IN, ROOT } = routes;

const ProtectedRoute = ({ shouldBeAuthorized }: ProtectedRouteProps) => {
  const { token } = useSelectUserAuth();
  
  const route = shouldBeAuthorized ? SIGN_IN : ROOT;
  const isValidState = token && shouldBeAuthorized || !token && !shouldBeAuthorized;
  
  return isValidState ? <Outlet /> : <Navigate to={route} replace />
}

export { ProtectedRoute }