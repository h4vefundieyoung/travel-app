import { useState, useCallback, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { AppInput, AppButton, TripInfo } from "~/common/components";
import { addBooking } from "~/app/store";
import { routes } from "~/app/types/enums";
import { formatDate } from "~/helpers";
import { type Trip } from "~/app/types";
import "./index.css";

interface BookingFormProps extends Omit<Trip, "description" | "image" | "createdAt"> {
  closeModal: () => void
}

const getMinDate = () => {
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);

  return formatDate(minDate);
}

const BookingForm = ({ title, duration, level, price, id, closeModal }: BookingFormProps) => {
  const [{ guests, date }, setFormState] = useState({ date: "", guests: 1 });
  const navigate = useNavigate();

  let totalPrice = guests * price;

  if (totalPrice < 0) {
    totalPrice = 0
  }

  const onChange = useCallback(({ target }: ChangeEvent<HTMLFormElement>) => {
    const { name, value } = target;

    setFormState((state) => {
      return { ...state, [name]: value }
    });
  }, [setFormState]);

  const onSubmit = useCallback((e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const booking = {
      totalPrice,
      guests,
      tripId: id,
      id: Date.now().toString(),
      date: new Date(date).toISOString(),
      trip: {
        title,
        duration,
        price
      }
    }

    addBooking(booking);
    navigate(routes.BOOKING);
  }, [date, duration, guests, price, id, title, totalPrice, navigate]);

  return (
    <div data-test-id="book-trip-popup" className="book-trip-popup">
      <button onClick={closeModal} data-test-id="book-trip-popup-close" className="book-trip-popup__close">
        ×
      </button>
      <form className="book-trip-popup__form" autoComplete="off" onChange={onChange} onSubmit={onSubmit}>
        <TripInfo
          dataTestTitle="book-trip-popup-title"
          dataTestDuration="book-trip-popup-duration"
          dataTestLevel="book-trip-popup-level"
          title={title}
          duration={duration}
          level={level}
        />
        <AppInput min={getMinDate()} heading="Date" data-test-id="book-trip-popup-date" value={date} name="date" type="date" required />
        <AppInput
          heading="Number of guests"
          data-test-id="book-trip-popup-guests"
          name="guests" type="number"
          max="10"
          min="1"
          value={guests}
          required
        />
        <span className="book-trip-popup__total">
          Total:
          <output data-test-id="book-trip-popup-total-value" className="book-trip-popup__total-value">
            ${totalPrice}
          </output>
        </span>
        <AppButton data-test-id="book-trip-popup-submit" type="submit">
          Book a trip
        </AppButton>
      </form>
    </div>
  )
}

export { BookingForm }