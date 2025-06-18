import { AppPage } from "~/common/components"
import { BookingsList } from "./components";
import "./index.css";

const BookingsPage = () => {
  return (
    <AppPage className="bookings-page">
      <BookingsList />
    </AppPage>
  )
};

export { BookingsPage }
