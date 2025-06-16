import { useState, useCallback } from "react";
import { useParams, Navigate } from "react-router-dom";

import { AppPage, AppButton, AppModal, TripInfo, TripPrice } from "~/common/components";
import { BookingForm } from "./components/booking-form";
import { routes } from "~/app/types/enums";
import trips from "~/assets/data/trips.json";
import "./index.css";

const TripPage = () => {
  const [modalState, setModalState] = useState(false);
  const { id } = useParams();

  const trip = trips.find(({ id: _id }) => id === _id);

  const closeModal = useCallback(() => setModalState(false), [setModalState]);
  const openModal = useCallback(() => setModalState(true), [setModalState]);

  return (
    trip ? <AppPage className="trip-page">
      <div className="trip">
        <img
          data-test-id="trip-details-image"
          src={trip.image}
          className="trip__img"
          alt="trip photo"
        />
        <div className="trip__content">
          <TripInfo
            dataTestTitle="trip-details-title"
            dataTestDuration="trip-details-duration"
            dataTestLevel="trip-details-level"
            title={trip.title}
            duration={trip.duration}
            level={trip.level}
          />
          <div data-test-id="trip-details-description" className="trip__description">
            {trip.description}
          </div>
          <TripPrice priceDataTest="trip-details-price-value" price={trip.price} />
          <AppButton onClick={openModal} data-test-id="trip-details-button" className="trip__button">
            Book a trip
          </AppButton>
        </div>
      </div>
      <AppModal isOpen={modalState}>
        <BookingForm {...trip} closeModal={closeModal} />
      </AppModal>
    </AppPage> :
    <Navigate to={routes.ROOT} />
  )
}

export { TripPage }