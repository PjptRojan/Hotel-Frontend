import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import RoomCard from '../components/RoomCard';
import rooms from '../data/rooms.json';
import { isPeakSeason, getPeakMonthNames } from '../utils/pricing';

/**
 * Rooms Page
 * Grid of all room cards with seasonal pricing info
 */
const Rooms = () => {
  const peakSeason = isPeakSeason();
  const peakMonths = getPeakMonthNames();

  return (
    <div>
      {/* Page Header */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 bg-gradient-to-br from-gray-900 to-gray-800 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1590490360182-c33d955e4c47?w=1600"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              Our <span className="text-terracotta-light">Rooms</span>
            </h1>
            <p className="mt-4 text-gray-300 max-w-xl mx-auto">
              Each room is uniquely designed to blend modern comfort with traditional
              Nepali warmth. Find your perfect retreat.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Seasonal Notice */}
      {peakSeason && (
        <div className="bg-teal text-white py-3 px-4 text-center text-sm">
          <span className="font-semibold">🔥 Peak Season Pricing Active</span> —
          Rates are higher during {peakMonths.join(', ')}. Book early for best availability!
        </div>
      )}

      {/* Rooms Grid */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Choose Your Room"
              subtitle="All rooms include complimentary breakfast, WiFi, and daily housekeeping."
            />
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {rooms.map((room, index) => (
              <AnimatedSection key={room.id} delay={index * 0.1}>
                <RoomCard room={room} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Rooms;
