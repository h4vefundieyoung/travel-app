import { type TripDto } from "~/app/types";
import "./index.css";

interface TripInfoProps extends Pick<TripDto, "title" | "duration" | "level"> {
  dataTestTitle?: string;
  dataTestDuration?: string;
  dataTestLevel?: string;
}

const TripInfo = ({ title, duration, level, dataTestDuration, dataTestLevel, dataTestTitle }: TripInfoProps) => {
  return (
    <div className="trip-info">
      <h3 data-test-id={dataTestTitle} className="trip-info__title">
        {title}
      </h3>
      <div className="trip-info__content">
        <span
          data-test-id={dataTestDuration}
          className="trip-info__duration"
        >
          <strong>{duration}</strong> days
        </span>
        <span data-test-id={dataTestLevel} className="trip-info__level">
          {level}
        </span>
      </div>
    </div>
  )
}

export { TripInfo }