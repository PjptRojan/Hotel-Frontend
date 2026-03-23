import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarDays, Users, User, Mail, Phone, Globe, MessageSquare,
  Check, ChevronRight, ChevronLeft, Home,
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { useBooking } from '../context/BookingContext';
import { useCurrency } from '../context/CurrencyContext';
import { getSeasonalPrice, isPeakSeason } from '../utils/pricing';
import rooms from '../data/rooms.json';

/**
 * Booking Page — Multi-step form
 * Step 1: Room + dates + guests
 * Step 2: Guest details
 * Step 3: Summary + confirmation
 */
const Booking = () => {
  const { booking, updateBooking, selectRoom, confirmBooking, resetBooking } = useBooking();
  const { convertPrice } = useCurrency();
  const [step, setStep] = useState(1);

  // Calculate total price
  const calculateTotal = () => {
    if (!booking.selectedRoom || !booking.checkIn || !booking.checkOut) return 0;
    const checkIn = new Date(booking.checkIn);
    const checkOut = new Date(booking.checkOut);
    const nights = Math.max(1, Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24)));
    const pricePerNight = getSeasonalPrice(
      booking.selectedRoom.basePriceNPR,
      booking.selectedRoom.peakPriceNPR
    );
    return pricePerNight * nights;
  };

  const getNights = () => {
    if (!booking.checkIn || !booking.checkOut) return 0;
    const checkIn = new Date(booking.checkIn);
    const checkOut = new Date(booking.checkOut);
    return Math.max(1, Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24)));
  };

  // Step navigation
  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  // Handle final confirmation
  const handleConfirm = () => {
    confirmBooking();
    setStep(3);
  };

  // Step indicator
  const steps = [
    { num: 1, label: 'Room & Dates' },
    { num: 2, label: 'Your Details' },
    { num: 3, label: 'Confirmation' },
  ];

  // Default dates
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date(tomorrow);
  dayAfter.setDate(dayAfter.getDate() + 1);

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <section className="pt-28 pb-8 lg:pt-36 lg:pb-12 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-3xl md:text-4xl font-bold text-white"
          >
            Book Your <span className="text-terracotta-light">Stay</span>
          </motion.h1>
          <p className="mt-3 text-gray-400 text-sm">
            Complete the steps below to reserve your room at Farmhouse Resort
          </p>
        </div>
      </section>

      {/* Step Indicator */}
      <div className="max-w-4xl mx-auto px-4 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6">
          <div className="flex items-center justify-between">
            {steps.map((s, i) => (
              <div key={s.num} className="flex items-center flex-1">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                      step >= s.num
                        ? 'bg-terracotta text-white'
                        : 'bg-gray-200 text-gray-400'
                    } ${booking.isConfirmed && s.num === 3 ? 'bg-teal text-white' : ''}`}
                  >
                    {booking.isConfirmed && s.num === 3 ? (
                      <Check size={16} />
                    ) : (
                      s.num
                    )}
                  </div>
                  <span
                    className={`hidden md:block text-sm font-medium ${
                      step >= s.num ? 'text-gray-900' : 'text-gray-400'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-4 rounded-full transition-colors ${
                      step > s.num ? 'bg-terracotta' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-4xl mx-auto px-4 py-8 lg:py-12">
        <AnimatePresence mode="wait">
          {/* ===== STEP 1: Room & Dates ===== */}
          {step === 1 && !booking.isConfirmed && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Room Selection */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="font-heading text-xl font-bold text-gray-900 mb-4">
                  Select Your Room
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {rooms.map((room) => {
                    const price = getSeasonalPrice(room.basePriceNPR, room.peakPriceNPR);
                    const isSelected = booking.selectedRoom?.id === room.id;
                    return (
                      <div
                        key={room.id}
                        onClick={() => selectRoom(room)}
                        className={`cursor-pointer rounded-xl border-2 p-4 transition-all duration-300 ${
                          isSelected
                            ? 'border-terracotta bg-terracotta/5'
                            : 'border-gray-200 hover:border-terracotta/50'
                        }`}
                      >
                        <div className="flex gap-4">
                          <img
                            src={room.thumbnail}
                            alt={room.name}
                            className="w-20 h-20 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 text-sm">{room.name}</h3>
                            <p className="text-xs text-gray-500 mt-1">{room.bedType} · Max {room.maxOccupancy}</p>
                            <p className="text-sm font-bold text-terracotta mt-2">
                              {convertPrice(price)}<span className="text-xs font-normal text-gray-500"> /night</span>
                            </p>
                          </div>
                          {isSelected && (
                            <div className="self-center">
                              <Check size={20} className="text-terracotta" />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Dates & Guests */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="font-heading text-xl font-bold text-gray-900 mb-4">
                  Dates & Guests
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase mb-1.5">
                      <CalendarDays size={14} className="text-teal" /> Check-in
                    </label>
                    <input
                      type="date"
                      value={booking.checkIn || tomorrow.toISOString().split('T')[0]}
                      onChange={(e) => updateBooking({ checkIn: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-3 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase mb-1.5">
                      <CalendarDays size={14} className="text-teal" /> Check-out
                    </label>
                    <input
                      type="date"
                      value={booking.checkOut || dayAfter.toISOString().split('T')[0]}
                      onChange={(e) => updateBooking({ checkOut: e.target.value })}
                      min={booking.checkIn || new Date().toISOString().split('T')[0]}
                      className="w-full px-3 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase mb-1.5">
                      <Users size={14} className="text-teal" /> Guests
                    </label>
                    <select
                      value={booking.guests}
                      onChange={(e) => updateBooking({ guests: Number(e.target.value) })}
                      className="w-full px-3 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => {
                    if (!booking.checkIn) updateBooking({ checkIn: tomorrow.toISOString().split('T')[0] });
                    if (!booking.checkOut) updateBooking({ checkOut: dayAfter.toISOString().split('T')[0] });
                    nextStep();
                  }}
                  disabled={!booking.selectedRoom}
                  className="flex items-center gap-2 px-8 py-3 bg-terracotta text-white font-semibold rounded-lg hover:bg-terracotta-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* ===== STEP 2: Guest Details ===== */}
          {step === 2 && !booking.isConfirmed && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="font-heading text-xl font-bold text-gray-900 mb-6">
                  Guest Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase mb-1.5">
                      <User size={14} className="text-teal" /> Full Name
                    </label>
                    <input
                      type="text"
                      value={booking.guestName}
                      onChange={(e) => updateBooking({ guestName: e.target.value })}
                      placeholder="John Doe"
                      className="w-full px-4 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase mb-1.5">
                      <Mail size={14} className="text-teal" /> Email
                    </label>
                    <input
                      type="email"
                      value={booking.guestEmail}
                      onChange={(e) => updateBooking({ guestEmail: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full px-4 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase mb-1.5">
                      <Phone size={14} className="text-teal" /> Phone Number
                    </label>
                    <input
                      type="tel"
                      value={booking.guestPhone}
                      onChange={(e) => updateBooking({ guestPhone: e.target.value })}
                      placeholder="+977 98..."
                      className="w-full px-4 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase mb-1.5">
                      <Globe size={14} className="text-teal" /> Nationality
                    </label>
                    <input
                      type="text"
                      value={booking.nationality}
                      onChange={(e) => updateBooking({ nationality: e.target.value })}
                      placeholder="e.g. Australian"
                      className="w-full px-4 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase mb-1.5">
                      <MessageSquare size={14} className="text-teal" /> Special Requests
                    </label>
                    <input
                      type="text"
                      value={booking.specialRequests}
                      onChange={(e) => updateBooking({ specialRequests: e.target.value })}
                      placeholder="e.g. Airport pickup, late check-in"
                      className="w-full px-4 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={prevStep}
                  className="flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <ChevronLeft size={16} /> Back
                </button>
                <button
                  onClick={nextStep}
                  disabled={!booking.guestName || !booking.guestEmail}
                  className="flex items-center gap-2 px-8 py-3 bg-terracotta text-white font-semibold rounded-lg hover:bg-terracotta-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Review Booking <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* ===== STEP 3: Summary & Confirmation ===== */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Confirmed State */}
              {booking.isConfirmed && (
                <AnimatedSection>
                  <div className="bg-teal/10 border-2 border-teal rounded-2xl p-8 text-center">
                    <div className="w-16 h-16 bg-teal rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check size={32} className="text-white" />
                    </div>
                    <h2 className="font-heading text-2xl font-bold text-gray-900">
                      Booking Confirmed!
                    </h2>
                    <p className="mt-2 text-gray-600">
                      Your reservation has been received. We look forward to welcoming you!
                    </p>
                    <p className="mt-4 text-sm text-gray-500">
                      Booking Reference:
                    </p>
                    <p className="text-2xl font-bold text-terracotta tracking-wider">
                      {booking.bookingRef}
                    </p>
                  </div>
                </AnimatedSection>
              )}

              {/* Booking Summary */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="font-heading text-xl font-bold text-gray-900 mb-6">
                  Booking Summary
                </h2>

                {booking.selectedRoom && (
                  <div className="space-y-4">
                    {/* Room */}
                    <div className="flex items-center gap-4 p-4 bg-cream rounded-xl">
                      <img
                        src={booking.selectedRoom.thumbnail}
                        alt={booking.selectedRoom.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-900">{booking.selectedRoom.name}</h3>
                        <p className="text-sm text-gray-500">{booking.selectedRoom.bedType}</p>
                      </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Check-in</p>
                        <p className="text-sm font-semibold text-gray-900 mt-1">{booking.checkIn}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Check-out</p>
                        <p className="text-sm font-semibold text-gray-900 mt-1">{booking.checkOut}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Guests</p>
                        <p className="text-sm font-semibold text-gray-900 mt-1">{booking.guests}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Nights</p>
                        <p className="text-sm font-semibold text-gray-900 mt-1">{getNights()}</p>
                      </div>
                    </div>

                    {/* Guest Info */}
                    <div className="pt-4 border-t border-gray-100 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Guest Name</span>
                        <span className="text-gray-900 font-medium">{booking.guestName}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Email</span>
                        <span className="text-gray-900 font-medium">{booking.guestEmail}</span>
                      </div>
                      {booking.guestPhone && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Phone</span>
                          <span className="text-gray-900 font-medium">{booking.guestPhone}</span>
                        </div>
                      )}
                      {booking.specialRequests && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Special Requests</span>
                          <span className="text-gray-900 font-medium">{booking.specialRequests}</span>
                        </div>
                      )}
                    </div>

                    {/* Total */}
                    <div className="pt-4 border-t-2 border-gray-200">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold text-gray-900">Total</span>
                        <span className="text-2xl font-bold text-terracotta">
                          {convertPrice(calculateTotal())}
                        </span>
                      </div>
                      {isPeakSeason() && (
                        <p className="text-xs text-teal mt-1 text-right">
                          Peak season rates applied
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between">
                {!booking.isConfirmed ? (
                  <>
                    <button
                      onClick={prevStep}
                      className="flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <ChevronLeft size={16} /> Back
                    </button>
                    <button
                      onClick={handleConfirm}
                      className="flex items-center gap-2 px-8 py-3 bg-teal text-white font-semibold rounded-lg hover:bg-teal-dark transition-colors shadow-md"
                    >
                      <Check size={16} /> Confirm Booking
                    </button>
                  </>
                ) : (
                  <Link
                    to="/"
                    onClick={resetBooking}
                    className="mx-auto flex items-center gap-2 px-8 py-3 bg-terracotta text-white font-semibold rounded-lg hover:bg-terracotta-dark transition-colors"
                  >
                    <Home size={16} /> Back to Home
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Booking;
