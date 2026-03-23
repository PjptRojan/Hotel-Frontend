import { Link } from 'react-router-dom';
import { Users, Bed, Wifi, Mountain, Eye, TreePine } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { isPeakSeason, getSeasonalPrice } from '../utils/pricing';

/**
 * RoomCard Component
 * Displays a room with image, info, pricing, and peak season badge
 */

// Amenity icon mapping
const amenityIcons = {
  wifi: Wifi,
  'mountain-view': Mountain,
  'lake-view': Eye,
  'garden-view': TreePine,
};

const RoomCard = ({ room }) => {
  const { convertPrice } = useCurrency();
  const peakSeason = isPeakSeason();
  const currentPrice = getSeasonalPrice(room.basePriceNPR, room.peakPriceNPR);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={room.thumbnail}
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        {/* Peak Season Badge */}
        {peakSeason && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-teal text-white text-xs font-bold rounded-full shadow-md">
            🔥 Peak Season
          </div>
        )}
        {/* Price Badge */}
        <div className="absolute bottom-3 right-3 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-lg shadow-md">
          <span className="text-terracotta font-bold text-sm">
            {convertPrice(currentPrice)}
          </span>
          <span className="text-gray-500 text-xs ml-1">/ night</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 lg:p-6">
        <h3 className="font-heading text-xl font-bold text-gray-900 group-hover:text-terracotta transition-colors">
          {room.name}
        </h3>

        {/* Room details */}
        <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
          <span className="flex items-center gap-1.5">
            <Bed size={14} className="text-teal" />
            {room.bedType}
          </span>
          <span className="flex items-center gap-1.5">
            <Users size={14} className="text-teal" />
            Max {room.maxOccupancy}
          </span>
        </div>

        <p className="mt-3 text-sm text-gray-600 leading-relaxed line-clamp-2">
          {room.shortDescription}
        </p>

        {/* Amenity Icons */}
        <div className="flex items-center gap-2 mt-4">
          {room.amenities.slice(0, 4).map((amenity) => {
            const Icon = amenityIcons[amenity];
            if (!Icon) return null;
            return (
              <span
                key={amenity}
                className="p-1.5 bg-cream rounded-md text-teal"
                title={amenity.replace('-', ' ')}
              >
                <Icon size={14} />
              </span>
            );
          })}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3 mt-5">
          <Link
            to={`/rooms/${room.slug}`}
            className="flex-1 text-center px-4 py-2.5 bg-terracotta text-white text-sm font-semibold rounded-lg hover:bg-terracotta-dark transition-colors duration-300"
          >
            Book Now
          </Link>
          <Link
            to={`/rooms/${room.slug}`}
            className="px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:border-terracotta hover:text-terracotta transition-colors duration-300"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
