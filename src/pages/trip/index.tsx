import { useState, useCallback } from "react";
import { useParams } from "react-router-dom";

import { AppPage, AppButton, AppModal, TripInfo, TripPrice, AppLoader } from "~/common/components";
import { BookingForm } from "./components/booking-form";
import { useGetTripQuery } from "~/modules/api/trips.api";
import "./index.css";

const TripPage = () => {
  const [modalState, setModalState] = useState(false);
  const { id } = useParams();
  const { data: trip, isLoading } = useGetTripQuery(id || "");

  const closeModal = useCallback(() => setModalState(false), [setModalState]);
  const openModal = useCallback(() => setModalState(true), [setModalState]);

  return (
      <AppPage className="trip-page">
        {
          isLoading ? <AppLoader /> : trip &&
            <>
              <div className="trip">
                <img
                  data-test-id="trip-details-image"
                  src={trip.image || ""}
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
            </>
          }
      </AppPage>
  )
}

export { TripPage }