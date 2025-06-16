import bookings from "~/assets/data/bookings.json"

const appStore = {
  bookings: bookings.map(({ date, trip, totalPrice, tripId, id, guests }) => ({ date, trip, totalPrice, tripId, id, guests }))
};

const addBooking = (booking: StoreBooking) => {
  appStore.bookings = [...appStore.bookings, booking];
}

const removeBooking = (_id: string) => {
  appStore.bookings = appStore.bookings.filter(({ id }) => id !== _id);
}

const getBookings = () => {
  return appStore.bookings
}

type AppStore = typeof appStore
type StoreBooking = typeof appStore["bookings"][0]

export { addBooking, removeBooking, getBookings, type AppStore, type StoreBooking }