import trips from "~/assets/data/trips.json";
import data from "~/assets/data/bookings.json";

type Booking = typeof data[0];
type Trip = typeof trips[0];

export { type Booking, type Trip }