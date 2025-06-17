import { Route, Routes, Navigate } from "react-router-dom";

import { routes } from "~/app/types/enums";
import { SignUpPage, SignInPage } from "~/pages";


const { ROOT, SIGN_IN, SIGN_UP } = routes;

const AppRouter = () => {
  return (
      <Routes>
        {/* <Route path={ROOT} element={<MainPage />} /> */}
        {/* <Route path={BOOKING} element={<BookingsPage />} /> */}
        <Route path={SIGN_IN} element={<SignInPage />} />
        <Route path={SIGN_UP} element={<SignUpPage />} />
        {/* <Route path={TRIP.concat("/:id")} element={<TripPage />} /> */}
        <Route path="*" element={<Navigate to={ROOT} replace />} />
      </Routes>
  )
}

export { AppRouter }