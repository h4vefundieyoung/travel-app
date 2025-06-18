import { appApi } from "./api";
import { endpoints } from "~/app/types/enums";
import { type TripDto } from "~/app/types";

const tripsApi = appApi.injectEndpoints({
  endpoints: (build) => ({
    getTrips: build.query<TripDto[], void>({
      query: () => ({
        url: endpoints.TRIPS
      })
    }),
    getTrip: build.query<TripDto, string>({
      query: (id: string) => ({
        url: endpoints.TRIPS.concat(`/${id}`)
      })
    }),
  })
});

const { useGetTripsQuery, useGetTripQuery } = tripsApi;

export { useGetTripsQuery, useGetTripQuery, tripsApi }