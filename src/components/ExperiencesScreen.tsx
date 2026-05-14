import { motion } from 'motion/react';
import { Clock, MapPin, Star, Bookmark } from 'lucide-react';
import { EXPERIENCES } from '../constants';

export default function ExperiencesScreen() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-primary/90 pt-12 pb-8 px-5 rounded-b-[40px] shadow-lg">
        <h1 className="text-3xl font-bold serif text-white mb-2">Experiences</h1>
        <p className="text-white/80 text-sm">Discover local culture through unique activities</p>
      </div>

      <div className="px-5 space-y-6">
        {/* Featured Card */}
        <div className="relative h-48 rounded-[32px] overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1544735049-31761f9bba6e?auto=format&fit=crop&q=80&w=800" 
            alt="Local Festival" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/30 bg-white/20 px-2 py-0.5 rounded backdrop-blur-sm">Editor's Choice</span>
            <h3 className="text-lg font-bold">Traditional Yakshagana Performance</h3>
            <p className="text-xs text-white/70">A vibrant theatrical experience from coastal Karnataka.</p>
          </div>
        </div>

        {/* List */}
        <div className="space-y-5 flex flex-col items-center">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-4 rounded-[28px] shadow-sm border border-gray-100 flex gap-4 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                <img 
                  src={exp.image} 
                  alt={exp.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold text-gray-900 leading-tight">{exp.name}</h4>
                    <Bookmark size={14} className="text-gray-300" />
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center bg-amber-50 px-1.5 py-0.5 rounded text-amber-600">
                      <Star size={10} fill="currentColor" />
                      <span className="text-[10px] font-bold ml-1">{exp.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-gray-400 font-medium">
                      <Clock size={10} />
                      <span>{exp.duration}</span>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold text-primary">₹{exp.price} / person</span>
                  <button className="text-[10px] font-bold text-white bg-primary px-3 py-1.5 rounded-xl">Book Now</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
