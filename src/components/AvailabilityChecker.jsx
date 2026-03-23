import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Users, Search } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

/**
 * AvailabilityChecker Component
 * Date range picker + guest selector that redirects to booking page
 */
const AvailabilityChecker = () => {
  const navigate = useNavigate();
  const { updateBooking } = useBooking();

  // Default check-in: tomorrow, check-out: day after
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date(tomorrow);
  dayAfter.setDate(dayAfter.getDate() + 1);

  const [checkIn, setCheckIn] = useState(tomorrow.toISOString().split('T')[0]);
  const [checkOut, setCheckOut] = useState(dayAfter.toISOString().split('T')[0]);
  const [guests, setGuests] = useState(2);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save dates and guests to booking context
    updateBooking({ checkIn, checkOut, guests });
    navigate('/booking');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-4xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl shadow-xl p-4 md:p-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Check-in */}
        <div className="relative">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            Check-in
          </label>
          <div className="relative">
            <CalendarDays size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-teal" />
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full pl-10 pr-3 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Check-out */}
        <div className="relative">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            Check-out
          </label>
          <div className="relative">
            <CalendarDays size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-teal" />
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              min={checkIn}
              className="w-full pl-10 pr-3 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Guests */}
        <div className="relative">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            Guests
          </label>
          <div className="relative">
            <Users size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-teal" />
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full pl-10 pr-3 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent appearance-none transition-all"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Search Button */}
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-2.5 bg-terracotta text-white font-semibold rounded-lg hover:bg-terracotta-dark transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            <Search size={16} />
            Check Availability
          </button>
        </div>
      </div>
    </form>
  );
};

export default AvailabilityChecker;
