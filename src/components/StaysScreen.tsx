import { motion } from 'motion/react';
import { Star, Heart, MapPin, Coffee, Waves, Mountain, TreePine } from 'lucide-react';
import { STAYS } from '../constants';
import { Stay } from '../types';

interface StaysScreenProps {
  onSelectStay: (stay: Stay) => void;
}

export default function StaysScreen({ onSelectStay }: StaysScreenProps) {
  const categories = [
    { id: 'all', label: 'All Stays', icon: TreePine },
    { id: 'hill', label: 'Hill Stays', icon: Mountain },
    { id: 'beach', label: 'Beach Stays', icon: Waves },
    { id: 'eco', label: 'Eco Stays', icon: Coffee },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-primary pt-12 pb-8 px-5 rounded-b-[40px] shadow-lg">
        <h1 className="text-3xl font-bold serif text-white mb-2">Stays</h1>
        <p className="text-white/80 text-sm">Handpicked homestays for a memorable stay</p>
      </div>

      {/* Best Price Banner */}
      <div className="mx-5 bg-amber-50 rounded-3xl p-5 flex items-center gap-4">
        <div className="bg-amber-100 p-3 rounded-2xl">
          <span className="text-xl">🏷️</span>
        </div>
        <div>
          <h3 className="text-sm font-bold text-amber-900 leading-tight">Best Price Guarantee</h3>
          <p className="text-[11px] text-amber-800/70 mt-1">Book directly with us for the best rates and personalized service.</p>
        </div>
      </div>

      {/* Categories */}
      <div className="px-5 grid grid-cols-2 gap-3">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button 
              key={cat.id}
              className="bg-white p-4 rounded-2xl flex items-center gap-3 border border-gray-100 shadow-sm hover:border-primary/30 transition-all"
            >
              <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-primary/10">
                <Icon size={18} className="text-gray-600" />
              </div>
              <span className="text-xs font-bold text-gray-900">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Recommended List */}
      <section className="px-5 space-y-5 pb-8">
        <h2 className="text-lg font-bold text-gray-900">Recommended Stays</h2>
        {STAYS.map((stay, idx) => (
          <motion.div
            key={stay.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100 group cursor-pointer"
            onClick={() => onSelectStay(stay)}
          >
            <div className="relative aspect-[16/9]">
              <img 
                src={stay.image} 
                alt={stay.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full text-rose-500 hover:bg-white transition-colors">
                <Heart size={18} />
              </button>
              <div className="absolute bottom-4 left-4 flex gap-2">
                <span className="bg-primary/90 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1 rounded-full">{stay.category}</span>
              </div>
            </div>
            <div className="p-5 flex justify-between items-start">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-gray-900">{stay.name}</h3>
                <div className="flex items-center gap-1 text-gray-500 text-xs font-medium">
                  <MapPin size={12} className="text-primary" />
                  <span>{stay.location}</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star size={14} fill="currentColor" />
                    <span className="text-xs font-bold">{stay.rating}</span>
                  </div>
                  <span className="text-[10px] text-gray-400 font-medium">({stay.reviews})</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400 font-medium">From</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-primary">₹{stay.pricePerNight.toLocaleString()}</span>
                  <span className="text-[10px] text-gray-500 font-medium">/ night</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
