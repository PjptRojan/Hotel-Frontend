import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, MapPin, Quote } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import RoomCard from '../components/RoomCard';
import AvailabilityChecker from '../components/AvailabilityChecker';
import rooms from '../data/rooms.json';
import amenities from '../data/amenities.json';
import testimonials from '../data/testimonials.json';
import galleryData from '../data/gallery.json';

/**
 * Home Page
 * Hero → Availability Checker → Featured Amenities → About → Featured Rooms → Testimonials → Instagram Gallery
 */
const Home = () => {
  const featuredRooms = rooms.filter((r) => r.featured);
  const featuredAmenities = amenities.slice(0, 6);
  const instagramPhotos = galleryData.slice(0, 8);

  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600"
            alt="Phewa Lake with Annapurna Range"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <p className="text-teal-light text-sm md:text-base font-medium tracking-[0.2em] uppercase mb-4">
              Boutique Guesthouse in Pokhara
            </p>
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Welcome to{' '}
              <span className="text-terracotta-light">Farmhouse</span>{' '}
              <span className="text-teal-light">Resort</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
              Where the tranquility of Phewa Lake meets the majesty of the Himalayas.
              Your home away from home in Pokhara.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-terracotta text-white font-semibold rounded-full hover:bg-terracotta-dark transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Check Availability <ArrowRight size={18} />
            </Link>
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full border border-white/30 hover:bg-white/20 transition-all duration-300"
            >
              Explore Rooms
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* ===== AVAILABILITY CHECKER ===== */}
      <section className="relative -mt-12 z-20 px-4">
        <AnimatedSection>
          <AvailabilityChecker />
        </AnimatedSection>
      </section>

      {/* ===== FEATURED AMENITIES STRIP ===== */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {featuredAmenities.map((amenity, index) => {
                const Icon = LucideIcons[amenity.icon] || LucideIcons.Star;
                return (
                  <AnimatedSection key={amenity.id} delay={index * 0.1}>
                    <div className="flex flex-col items-center text-center p-4 group">
                      <div className="p-3 bg-cream rounded-xl text-teal group-hover:bg-teal group-hover:text-white transition-all duration-300">
                        <Icon size={24} />
                      </div>
                      <p className="mt-3 text-sm font-medium text-gray-700">
                        {amenity.title}
                      </p>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== ABOUT SNIPPET ===== */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
                  alt="Mountain views from Farmhouse Resort"
                  className="rounded-2xl shadow-xl w-full aspect-[4/3] object-cover"
                />
                {/* Floating stats card */}
                <div className="absolute -bottom-6 -right-4 md:right-8 bg-white p-4 rounded-xl shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-terracotta">15+</p>
                      <p className="text-xs text-gray-500">Years</p>
                    </div>
                    <div className="w-px h-10 bg-gray-200" />
                    <div className="text-center">
                      <p className="text-2xl font-bold text-teal">5000+</p>
                      <p className="text-xs text-gray-500">Guests</p>
                    </div>
                    <div className="w-px h-10 bg-gray-200" />
                    <div className="text-center">
                      <p className="text-2xl font-bold text-terracotta">4.9</p>
                      <p className="text-xs text-gray-500">Rating</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <p className="text-teal text-sm font-semibold tracking-widest uppercase">
                About Us
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                A Sanctuary by the <span className="text-terracotta">Lake</span>
              </h2>
              <p className="mt-6 text-gray-600 leading-relaxed">
                Nestled along the serene shores of Phewa Lake, Farmhouse Resort is a
                boutique guesthouse that captures the essence of Nepali warmth and
                hospitality. Our family-run retreat offers thoughtfully designed rooms,
                organic farm-to-table dining, and panoramic views of the Annapurna range.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Whether you're seeking adventure on the lake, peace in our garden, or a
                base camp for trekking the Himalayas, Farmhouse Resort is your perfect
                haven in Pokhara.
              </p>
              <div className="mt-8 flex items-center gap-3">
                <Link
                  to="/amenities"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-terracotta text-white font-semibold rounded-full hover:bg-terracotta-dark transition-colors duration-300"
                >
                  Discover More <ArrowRight size={16} />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== FEATURED ROOMS ===== */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Our Rooms"
              subtitle="Carefully designed spaces where comfort meets Nepali charm. Each room tells a story of the mountains."
            />
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredRooms.map((room, index) => (
              <AnimatedSection key={room.id} delay={index * 0.15}>
                <RoomCard room={room} />
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection>
            <div className="text-center mt-10">
              <Link
                to="/rooms"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-terracotta text-terracotta font-semibold rounded-full hover:bg-terracotta hover:text-white transition-all duration-300"
              >
                View All Rooms <ArrowRight size={16} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Guest Stories"
              subtitle="Hear what travelers from around the world have to say about their stay."
              light
            />
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.slice(0, 3).map((t, index) => (
              <AnimatedSection key={t.id} delay={index * 0.15}>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 lg:p-8 hover:bg-white/10 transition-colors duration-300">
                  <Quote size={24} className="text-terracotta-light mb-4" />
                  <p className="text-gray-300 text-sm leading-relaxed italic">
                    "{t.text}"
                  </p>
                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold text-sm">{t.name}</p>
                      <p className="text-gray-500 text-xs flex items-center gap-1 mt-0.5">
                        <MapPin size={10} /> {t.country}
                      </p>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className="text-yellow-400 fill-yellow-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== INSTAGRAM GALLERY GRID ===== */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Follow Our Journey"
              subtitle="Moments captured at Farmhouse Resort — follow us @farmhouseresort"
            />
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {instagramPhotos.map((photo, index) => (
              <AnimatedSection key={photo.id} delay={index * 0.05}>
                <div className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                    <p className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center px-3">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=1600"
            alt="Mountain view"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-terracotta/80" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center px-4">
          <AnimatedSection>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-white">
              Your Mountain Escape Awaits
            </h2>
            <p className="mt-6 text-white/90 text-lg">
              Book your stay at Farmhouse Resort and create memories that last a
              lifetime.
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-white text-terracotta font-bold rounded-full hover:bg-cream transition-colors duration-300 shadow-xl"
            >
              Reserve Your Room <ArrowRight size={18} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Home;
