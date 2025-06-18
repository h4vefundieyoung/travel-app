import { TripCard } from "./components/trip-card";
import { type TripDto } from "~/app/types";
import "./index.css";

interface TripsListProps {
  tripsData: TripDto[];
}

const TripsList = ({ tripsData }: TripsListProps) => {
  const cards = tripsData.map((tripData) => <TripCard key={tripData.id} {...tripData} />);

  return (
    <section className="trips">
      <h2 className="visually-hidden">Trips List</h2>
      <ul className="trip-list">
        {cards}
      </ul>
    </section>
  )
};

export { TripsList }