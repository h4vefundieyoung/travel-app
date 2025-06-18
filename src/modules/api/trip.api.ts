import { appApi } from "./api";
import { endpoints } from "~/app/types/enums";
import { type TripDto } from "~/app/types";

const tripApi = appApi.injectEndpoints({
  endpoints: (build) => ({
    getTrips: build.query<TripDto[], void>({
      query: () => ({
        url: endpoints.TRIPS
      })
    })
  })
});

const { useGetTripsQuery } = tripApi;

export { useGetTripsQuery, tripApi }