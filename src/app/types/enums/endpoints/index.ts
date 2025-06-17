const endpoints = {
  SIGN_IN: "/auth/sign-in",
  SIGN_UP: "/auth/sign-up",
  USER: "/auth/authenticated-user",
  TRIPS: "/trips",
  BOOKINGS: "/bookings"
} as const;

export { endpoints }