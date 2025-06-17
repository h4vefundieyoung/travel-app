import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { type AppRootState } from "~/app/types";

const appApi = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_APP_API,
    prepareHeaders(headers, { getState }) {
      const {
        auth: { token },
      } = getState() as AppRootState;

      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),
  reducerPath: "api",
  tagTypes: ["Trip", "Booking"],
  endpoints: () => ({})
});

export { appApi };
