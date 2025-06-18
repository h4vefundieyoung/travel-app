import { useCallback, useMemo } from "react";

import { useGetBookingsQuery, useDeleteBookingMutation } from "~/modules/api/bookings.api";
import { BookingCard } from "./components";
import { AppLoader } from "~/common/components";
import { fireSucessToast } from "~/helpers";
import "./index.css";

const BookingsList = () => {
  const { data, isLoading } = useGetBookingsQuery();
  const [removeBooking] = useDeleteBookingMutation();

  const onCardRemove = useCallback(async (_id: string) => {
    await removeBooking(_id).unwrap();
    fireSucessToast("Booking was successfully cancelled");
  }, [removeBooking]);
  
  const cards = useMemo(() => 
    data && [...data]
    .sort(({ date }, { date: _date }) => Date.parse(date) - Date.parse(_date))
    .map((bookingData) => <BookingCard key={bookingData.id} {...bookingData} onRemove={onCardRemove} />),
  [data, onCardRemove]);
  
  return (
    isLoading ? <AppLoader /> : 
    <ul className="bookings__list">
      {cards}
    </ul>
  )
}

export { BookingsList }