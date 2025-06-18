import { appApi } from "./api";
import { endpoints, methods } from "~/app/types/enums";
import type {
  BookingDto,
  BookingPostRequestDto,
  BookingPostResponseDto,
} from "~/app/types";

const bookingsApi = appApi.injectEndpoints({
  endpoints: (build) => ({
    getBookings: build.query<BookingDto[], void>({
      query: () => ({
        url: endpoints.BOOKINGS,
      }),
      providesTags: ["bookings"]
    }),
    postBooking: build.mutation<BookingPostResponseDto, BookingPostRequestDto>({
      query: (body) => ({
        url: endpoints.BOOKINGS,
        method: methods.POST,
        body
      }),
      invalidatesTags: ["bookings"]
    }),
    deleteBooking: build.mutation<void, string>({
      query: (id) => ({
        url: endpoints.BOOKINGS.concat(`/${id}`),
        method: methods.DELETE
      }),
      onQueryStarted: async (id, { dispatch, queryFulfilled }) => {
        const optimisticUpdate = dispatch(
          bookingsApi.util.updateQueryData('getBookings', undefined, (draft) => {
            return draft.filter((booking) => booking.id !== id);
          })
        );

        try {
          await queryFulfilled;
        } catch {
          optimisticUpdate.undo();
        }
      }
    })
  }),
});

const { useDeleteBookingMutation, useGetBookingsQuery, usePostBookingMutation } = bookingsApi;

export { useDeleteBookingMutation, useGetBookingsQuery, usePostBookingMutation, bookingsApi };
