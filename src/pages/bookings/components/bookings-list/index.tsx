import { useCallback } from "react";

import { useGetBookingsQuery, useDeleteBookingMutation } from "~/modules/api/bookings.api";
import { BookingCard } from "./components";
import { AppLoader } from "~/common/components";
import "./index.css";

const BookingsList = () => {
  const { data, isLoading } = useGetBookingsQuery();
  const [removeBooking] = useDeleteBookingMutation();

  const onCardRemove = useCallback((_id: string) => {
    removeBooking(_id);
  }, [removeBooking]);

  const cards = data && data
  .sort(({ date }, { date: _date }) => Date.parse(date) - Date.parse(_date))
  .map((bookingData) => <BookingCard key={bookingData.id} {...bookingData} onRemove={onCardRemove} />)

  return (
    isLoading  ? <AppLoader /> : 
    <ul className="bookings__list">
      {cards}
    </ul>
  )
}

export { BookingsList }