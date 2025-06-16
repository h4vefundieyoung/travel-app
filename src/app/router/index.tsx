import { Route, Routes, Navigate } from "react-router-dom";

import { routes } from "../types/enums";
import { SignUpPage, SignInPage, MainPage, TripPage, BookingsPage } from "~/pages";

const { ROOT, BOOKING, SIGN_IN, SIGN_UP, TRIP } = routes;

const AppRouter = () => {
  return (
      <Routes>
        <Route path={ROOT} element={<MainPage />} />
        <Route path={BOOKING} element={<BookingsPage />} />
        <Route path={SIGN_IN} element={<SignInPage />} />
        <Route path={SIGN_UP} element={<SignUpPage />} />
        <Route path={TRIP.concat("/:id")} element={<TripPage />} />
        <Route path="*" element={<Navigate to={ROOT} replace />} />
      </Routes>
  )
}

export { AppRouter }