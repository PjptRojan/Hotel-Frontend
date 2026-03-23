import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Bed, Users, Wifi, Mountain, Eye, TreePine, Wind, Coffee,
  Bath, Monitor, Baby, ArrowLeft, Check,
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import Lightbox from '../components/Lightbox';
import { useCurrency } from '../context/CurrencyContext';
import { useBooking } from '../context/BookingContext';
import { isPeakSeason, getSeasonalPrice } from '../utils/pricing';
import rooms from '../data/rooms.json';

/**
 * Room Detail Page
 * Dynamic route /rooms/:slug — shows full details, gallery, pricing table, and booking form
 */

// Amenity details mapping
const amenityDetails = {
  wifi: { icon: Wifi, label: 'Free High-Speed WiFi' },
  'mountain-view': { icon: Mountain, label: 'Mountain View' },
  'lake-view': { icon: Eye, label: 'Lake View' },
  'garden-view': { icon: TreePine, label: 'Garden View' },
  balcony: { icon: Wind, label: 'Private Balcony' },
  'air-conditioning': { icon: Wind, label: 'Air Conditioning' },
  minibar: { icon: Coffee, label: 'Minibar' },
  'room-service': { icon: Coffee, label: 'Room Service' },
  bathtub: { icon: Bath, label: 'Bathtub' },
  workspace: { icon: Monitor, label: 'Work Desk' },
  patio: { icon: TreePine, label: 'Private Patio' },
  'family-friendly': { icon: Baby, label: 'Family Friendly' },
};

const RoomDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { currency, convertPrice } = useCurrency();
  const { updateBooking, selectRoom } = useBooking();

  // Find the room by slug
  const room = rooms.find((r) => r.slug === slug);

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Booking form state
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream pt-20">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold text-gray-900">Room Not Found</h2>
          <p className="mt-2 text-gray-600">The room you're looking for doesn't exist.</p>
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-terracotta text-white rounded-full hover:bg-terracotta-dark transition-colors"
          >
            <ArrowLeft size={16} /> Back to Rooms
          </Link>
        </div>
      </div>
    );
  }

  const peakSeason = isPeakSeason();
  const currentPrice = getSeasonalPrice(room.basePriceNPR, room.peakPriceNPR);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handleBookNow = (e) => {
    e.preventDefault();
    selectRoom(room);
    updateBooking({ checkIn, checkOut, guests });
    navigate('/booking');
  };

  return (
    <div className="bg-cream">
      {/* Image Gallery */}
      <section className="pt-20 lg:pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 rounded-2xl overflow-hidden">
            {/* Main image */}
            <div
              className="md:col-span-2 md:row-span-2 cursor-pointer relative group"
              onClick={() => openLightbox(0)}
            >
              <img
                src={room.images[0]}
                alt={room.name}
                className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </div>
            {/* Secondary images */}
            {room.images.slice(1, 4).map((img, i) => (
              <div
                key={i}
                className="hidden md:block cursor-pointer relative group"
                onClick={() => openLightbox(i + 1)}
              >
                <img
                  src={img}
                  alt={`${room.name} ${i + 2}`}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                {/* Show "View all" on last image */}
                {i === 2 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <span className="text-white text-sm font-semibold">View All Photos</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Info */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left: Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Back link & Title */}
              <AnimatedSection>
                <Link
                  to="/rooms"
                  className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-terracotta transition-colors mb-4"
                >
                  <ArrowLeft size={14} /> Back to Rooms
                </Link>
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <h1 className="font-heading text-3xl md:text-4xl font-bold text-gray-900">
                      {room.name}
                    </h1>
                    <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <Bed size={16} className="text-teal" />
                        {room.bedType}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users size={16} className="text-teal" />
                        Up to {room.maxOccupancy} guests
                      </span>
                    </div>
                  </div>
                  {peakSeason && (
                    <span className="px-3 py-1 bg-teal text-white text-xs font-bold rounded-full">
                      🔥 Peak Season
                    </span>
                  )}
                </div>
              </AnimatedSection>

              {/* Description */}
              <AnimatedSection>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-600 leading-relaxed">{room.description}</p>
                </div>
              </AnimatedSection>

              {/* Amenities */}
              <AnimatedSection>
                <h3 className="font-heading text-xl font-bold text-gray-900 mb-4">
                  Room Amenities
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {room.amenities.map((key) => {
                    const detail = amenityDetails[key];
                    if (!detail) return null;
                    const Icon = detail.icon;
                    return (
                      <div
                        key={key}
                        className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-100"
                      >
                        <Icon size={18} className="text-teal shrink-0" />
                        <span className="text-sm text-gray-700">{detail.label}</span>
                      </div>
                    );
                  })}
                </div>
              </AnimatedSection>

              {/* Pricing Table */}
              <AnimatedSection>
                <h3 className="font-heading text-xl font-bold text-gray-900 mb-4">
                  Pricing
                </h3>
                <div className="overflow-hidden rounded-xl border border-gray-200">
                  <table className="w-full">
                    <thead className="bg-gray-900 text-white">
                      <tr>
                        <th className="text-left px-5 py-3 text-sm font-semibold">Season</th>
                        <th className="text-left px-5 py-3 text-sm font-semibold">Months</th>
                        <th className="text-right px-5 py-3 text-sm font-semibold">Per Night</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100 bg-white">
                        <td className="px-5 py-3 text-sm text-gray-700">Regular Season</td>
                        <td className="px-5 py-3 text-sm text-gray-500">May – Sep, Dec – Feb</td>
                        <td className="px-5 py-3 text-sm text-right font-semibold text-gray-900">
                          {convertPrice(room.basePriceNPR)}
                        </td>
                      </tr>
                      <tr className="bg-teal/5">
                        <td className="px-5 py-3 text-sm text-gray-700">
                          <span className="flex items-center gap-2">
                            Peak Season
                            {peakSeason && (
                              <span className="px-2 py-0.5 bg-teal text-white text-[10px] font-bold rounded-full">
                                NOW
                              </span>
                            )}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-sm text-gray-500">Mar – Apr, Oct – Nov</td>
                        <td className="px-5 py-3 text-sm text-right font-semibold text-terracotta">
                          {convertPrice(room.peakPriceNPR)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </AnimatedSection>
            </div>

            {/* Right: Booking Sidebar */}
            <div className="lg:col-span-1">
              <AnimatedSection direction="right">
                <div className="sticky top-24 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                  <div className="text-center mb-6">
                    <p className="text-3xl font-bold text-terracotta">
                      {convertPrice(currentPrice)}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">per night</p>
                  </div>

                  <form onSubmit={handleBookNow} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                        Check-in
                      </label>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        required
                        className="w-full px-3 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                        Check-out
                      </label>
                      <input
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        min={checkIn || new Date().toISOString().split('T')[0]}
                        required
                        className="w-full px-3 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                        Guests
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full px-3 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal appearance-none"
                      >
                        {Array.from({ length: room.maxOccupancy }, (_, i) => i + 1).map(
                          (n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? 'Guest' : 'Guests'}
                            </option>
                          )
                        )}
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-terracotta text-white font-semibold rounded-lg hover:bg-terracotta-dark transition-colors duration-300 shadow-md"
                    >
                      Reserve Now
                    </button>
                  </form>

                  <div className="mt-5 space-y-2">
                    {['Free cancellation', 'Breakfast included', 'No prepayment needed'].map(
                      (text) => (
                        <p key={text} className="flex items-center gap-2 text-xs text-gray-500">
                          <Check size={12} className="text-teal" />
                          {text}
                        </p>
                      )
                    )}
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        images={room.images}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={() =>
          setLightboxIndex((prev) =>
            prev === 0 ? room.images.length - 1 : prev - 1
          )
        }
        onNext={() =>
          setLightboxIndex((prev) =>
            prev === room.images.length - 1 ? 0 : prev + 1
          )
        }
      />
    </div>
  );
};

export default RoomDetail;
