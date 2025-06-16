import { useCallback } from "react";

import { type StoreBooking } from "~/app/store";
import { formatDate } from "~/helpers";
import "./index.css";

interface BookingCardProps extends StoreBooking {
  onRemove: (id: string) => void 
}

const BookingCard = ({ trip: { title }, guests, date , totalPrice, id, onRemove }: BookingCardProps) => {
  const onCardRemove = useCallback(() => {
    onRemove(id);
  }, [onRemove, id]);

  return (
    <li data-test-id="booking" className="booking">
      <h3 data-test-id="booking-title" className="booking__title">{title}</h3>
      <span data-test-id="booking-guests" className="booking__guests">
        {guests} guests
      </span>
      <span data-test-id="booking-date" className="booking__date">
        {formatDate(date)}
      </span>
      <span data-test-id="booking-total" className="booking__total">
        ${totalPrice}
      </span>
      <button
        onClick={onCardRemove}
        data-test-id="booking-cancel"
        className="booking__cancel"
        title="Cancel booking"
      >
        <span className="visually-hidden">Cancel booking</span>
        ×
      </button>
    </li>
  )
}

export { BookingCard }