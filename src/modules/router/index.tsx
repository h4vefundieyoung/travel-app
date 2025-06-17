import { Route, Routes, Navigate } from "react-router-dom";

import { routes } from "~/app/types/enums";
import { SignUpPage, SignInPage } from "~/pages";
import { ProtectedRoute } from "./components/protected-route/protected-route";

const { ROOT, SIGN_IN, SIGN_UP } = routes;

const AppRouter = () => {
  return (
      <Routes>
        <Route element={<ProtectedRoute shouldBeAuthorized={true} />}>
          {/* <Route path={ROOT} element={<MainPage />} /> */}
          {/* <Route path={BOOKING} element={<BookingsPage />} /> */}
          {/* <Route path={TRIP.concat("/:id")} element={<TripPage />} /> */}
        </Route>
        <Route element={<ProtectedRoute shouldBeAuthorized={false} />}>
          <Route path={SIGN_IN} element={<SignInPage />} />
          <Route path={SIGN_UP} element={<SignUpPage />} />
        </Route>
        <Route path="*" element={<Navigate to={ROOT} replace />} />
      </Routes>
  )
}

export { AppRouter }