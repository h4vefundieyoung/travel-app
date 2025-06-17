import { type TripDto } from "./trip.dto";

interface BookingDto {
  id: string;
  tripId: string;
  userId: string;
  guests: number;
  totalPrice: number;
  date: string;
  createdAt: string;
  trip: Pick<TripDto, "title" | "duration" | "price">
}

export type { BookingDto }