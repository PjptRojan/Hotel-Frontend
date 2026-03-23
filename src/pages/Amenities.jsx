import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import amenities from '../data/amenities.json';

/**
 * Amenities Page
 * Visual grid of all guesthouse amenities with icons and descriptions
 */
const Amenities = () => {
  return (
    <div>
      {/* Page Header */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 bg-gradient-to-br from-gray-900 to-gray-800 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1600"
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
              Our <span className="text-terracotta-light">Amenities</span>
            </h1>
            <p className="mt-4 text-gray-300 max-w-xl mx-auto">
              Everything you need for a comfortable and memorable stay in Pokhara.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="What We Offer"
              subtitle="From adventure activities to relaxation, Farmhouse Resort has everything to make your stay special."
            />
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {amenities.map((amenity, index) => {
              const Icon = LucideIcons[amenity.icon] || LucideIcons.Star;
              return (
                <AnimatedSection key={amenity.id} delay={index * 0.05}>
                  <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg border border-gray-100 hover:border-terracotta/30 transition-all duration-300 group h-full">
                    <div className="w-14 h-14 bg-cream rounded-xl flex items-center justify-center text-teal group-hover:bg-teal group-hover:text-white transition-all duration-300">
                      <Icon size={28} />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-gray-900 mt-4 group-hover:text-terracotta transition-colors">
                      {amenity.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                      {amenity.description}
                    </p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-heading text-3xl font-bold text-gray-900">
              Need Something Else?
            </h2>
            <p className="mt-4 text-gray-600 max-w-xl mx-auto">
              We're happy to arrange additional services including trekking guides,
              airport transfers, and special celebrations.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 mt-8 px-8 py-3 bg-terracotta text-white font-semibold rounded-full hover:bg-terracotta-dark transition-colors duration-300"
            >
              Get in Touch
            </a>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Amenities;
