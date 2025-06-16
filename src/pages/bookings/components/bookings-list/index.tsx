import { useState, useCallback } from "react";

import { getBookings, removeBooking } from "~/app/store"
import { BookingCard } from "./components";
import "./index.css";

const BookingsList = () => {
  const [bookings, setBookings] = useState(getBookings());

  const onCardRemove = useCallback((_id: string) => {
    setBookings(bookings.filter(({ id }) => id !== _id));
    removeBooking(_id);
  }, [setBookings, bookings]);

  const cards = bookings
  .sort(({ date }, { date: _date }) => Date.parse(date) - Date.parse(_date))
  .map((bookingData) => <BookingCard key={bookingData.id} {...bookingData} onRemove={onCardRemove} />)

  return (
    <ul className="bookings__list">
      {cards}
    </ul>
  )
}

export { BookingsList }