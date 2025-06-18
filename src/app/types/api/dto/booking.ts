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

type BookingPostRequestDto = Pick<BookingDto, "guests" | "tripId" | "date">
type BookingPostResponseDto = BookingDto;

type BookingDeleteRequestDto = string;

export type { BookingDto, BookingPostRequestDto, BookingDeleteRequestDto, BookingPostResponseDto }