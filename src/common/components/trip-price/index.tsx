import { type TripDto } from "~/app/types";
import "./index.css";

interface TripPriceProps extends Pick<TripDto, "price"> {
  priceDataTest?: string;
}

const TripPrice = ({ price, priceDataTest }: TripPriceProps) => {
  return (
    <div className="trip-price">
      <span>Price</span>
      <strong
        data-test-id={priceDataTest}
        className="trip-price__value"
      >
        ${price}
      </strong>
    </div>
  )
}

export { TripPrice }