import * as bookingsApi from '../api/bookings';

// Thin wrapper around src/api/bookings.ts. Components must go through this
// service layer rather than importing src/api directly.
export const bookingService = {
  getBookings: bookingsApi.getBookings,
  getBooking: bookingsApi.getBooking,
  createBooking: bookingsApi.createBooking,
  updateBookingStatus: bookingsApi.updateBookingStatus,
  deleteBooking: bookingsApi.deleteBooking,
};
