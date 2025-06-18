import { Link } from "react-router-dom";

import { routes } from "~/app/types/enums";
import { TripInfo, TripPrice } from "~/common/components";
import { type TripDto } from "~/app/types/api/dto";
import "./index.css";

type TripCardProps = Omit<TripDto, "description" | "createdAt">;

const TripCard = ({ id, title, level, duration, price, image }: TripCardProps) => {
  return (
    <li data-test-id="trip-card" className="trip-card">
      <img
        data-test-id="trip-card-image"
        src={image}
        alt="trip photo"
      />
      <div className="trip-card__content">
        <TripInfo
          dataTestTitle="trip-card-title"
          dataTestDuration="trip-card-duration"
          dataTestLevel="trip-card-level"
          title={title}
          level={level}
          duration={duration}
        />
        <TripPrice priceDataTest="trip-card-price-value" price={price} />
      </div>
      <Link data-test-id="trip-card-link" to={routes.TRIP.concat(`/${id}`)} className="button">
        Discover a trip
      </Link>
    </li>
  )
}

export { TripCard }