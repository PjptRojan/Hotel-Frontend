import { createContext, useContext, useState } from 'react';

/**
 * BookingContext
 * Manages booking state across the multi-step booking flow
 */
const BookingContext = createContext();

const initialBookingState = {
  // Step 1: Room & dates
  selectedRoom: null,
  checkIn: '',
  checkOut: '',
  guests: 1,
  // Step 2: Guest details
  guestName: '',
  guestEmail: '',
  guestPhone: '',
  nationality: '',
  specialRequests: '',
  // Step 3: Confirmation
  bookingRef: null,
  isConfirmed: false,
};

/**
 * Generate a fake booking reference number
 * @returns {string} Booking reference like "FR-20260323-A7B3"
 */
const generateBookingRef = () => {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `FR-${date}-${suffix}`;
};

export const BookingProvider = ({ children }) => {
  const [booking, setBooking] = useState(initialBookingState);

  // Update specific booking fields
  const updateBooking = (updates) => {
    setBooking((prev) => ({ ...prev, ...updates }));
  };

  // Set the selected room (from room data)
  const selectRoom = (room) => {
    setBooking((prev) => ({ ...prev, selectedRoom: room }));
  };

  // Confirm booking — generates a reference number
  const confirmBooking = () => {
    const ref = generateBookingRef();
    setBooking((prev) => ({
      ...prev,
      bookingRef: ref,
      isConfirmed: true,
    }));
    return ref;
  };

  // Reset booking to initial state
  const resetBooking = () => {
    setBooking(initialBookingState);
  };

  return (
    <BookingContext.Provider
      value={{
        booking,
        updateBooking,
        selectRoom,
        confirmBooking,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

/**
 * Custom hook to access booking context
 */
export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

export default BookingContext;
