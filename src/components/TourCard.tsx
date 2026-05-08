import React from 'react';
import { Tour } from '../types';
import { formatCurrency } from '../utils';
import { MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface TourCardProps {
  tour: Tour;
  onBook: (tour: Tour) => void;
}

export const TourCard: React.FC<TourCardProps> = ({ tour, onBook }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-3xl overflow-hidden border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-500"
    >
      <div className="relative h-72 overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-zinc-900 shadow-sm">
          {tour.category}
        </div>
      </div>

      <div className="p-8">
        <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold uppercase tracking-widest mb-3">
          <MapPin className="w-3 h-3" />
          {tour.location}
        </div>
        <h3 className="text-2xl font-bold text-zinc-900 mb-3 group-hover:text-emerald-600 transition-colors">
          {tour.title}
        </h3>
        <p className="text-zinc-500 text-sm leading-relaxed mb-6 line-clamp-2">
          {tour.description}
        </p>

        <div className="flex items-center justify-between pt-6 border-t border-zinc-50">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-medium">
              <Clock className="w-3.5 h-3.5" />
              {tour.duration}
            </div>
            <div className="text-lg font-bold text-zinc-900">
              {formatCurrency(tour.price)}
            </div>
          </div>
          <button
            onClick={() => onBook(tour)}
            className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900 text-white rounded-full text-sm font-semibold hover:bg-emerald-600 transition-all active:scale-95"
          >
            Bron qilish
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
