import { motion } from 'motion/react';
import { Search, Bell, ChevronRight, MessageCircle, MapPin } from 'lucide-react';
import { POPULAR_DESTINATIONS, STAYS } from '../constants';

interface HomeScreenProps {
  onNavigate: (tab: string) => void;
  onAssistantClick: () => void;
}

export default function HomeScreen({ onNavigate, onAssistantClick }: HomeScreenProps) {
  return (
    <div className="px-5 py-6 space-y-8">
      {/* Header */}
      <header className="flex justify-between items-start">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold serif text-gray-900 leading-tight">Namma Homestay</h1>
          <p className="text-sm text-gray-500 font-medium">Feel at home, wherever you go</p>
        </div>
        <button className="p-2 bg-white rounded-full shadow-sm">
          <Bell size={20} className="text-gray-600" />
        </button>
      </header>

      {/* Hero Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative group cursor-pointer overflow-hidden rounded-[32px] bg-primary h-44 flex items-center p-8 text-white"
        onClick={() => onNavigate('stays')}
      >
        <div className="space-y-2 z-10">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
              <Search size={24} />
            </div>
            <h2 className="text-xl font-semibold">Find Your Perfect Stay</h2>
          </div>
          <p className="text-sm text-white/80">Comfortable stays with a personal touch</p>
        </div>
        <ChevronRight className="absolute right-8 top-1/2 -translate-y-1/2 opacity-60 group-hover:opacity-100 transition-opacity" size={28} />
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white/10 to-transparent pointer-events-none" />
      </motion.div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Search location, property, or experience..."
          className="w-full bg-white py-4 pl-12 pr-4 rounded-2xl border-none shadow-sm text-sm focus:ring-2 focus:ring-primary/20 outline-none"
        />
      </div>

      {/* Action Grid */}
      <div className="grid grid-cols-2 gap-4">
        <ActionCard 
          icon={<Search className="text-amber-800" />} 
          label="Browse Stays" 
          sub="Explore homestays" 
          bgColor="bg-amber-100/50"
          onClick={() => onNavigate('stays')}
        />
        <ActionCard 
          icon={<MessageCircle className="text-rose-800" />} 
          label="AI Assistant" 
          sub="Plan your stay" 
          bgColor="bg-rose-100/50"
          onClick={onAssistantClick}
        />
        <ActionCard 
          icon={<ChevronRight className="rotate-90 text-blue-800" />} 
          label="Experiences" 
          sub="Local activities" 
          bgColor="bg-blue-100/50"
          onClick={() => onNavigate('experiences')}
        />
        <ActionCard 
          icon={<MapPin className="text-emerald-800" />} 
          label="Nearby Places" 
          sub="Explore around" 
          bgColor="bg-emerald-100/50"
        />
      </div>

      {/* Need Help Banner */}
      <div className="bg-orange-50/70 p-5 rounded-3xl flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white rounded-2xl shadow-sm">
            <MessageCircle className="text-orange-600" size={20} />
          </div>
          <div className="space-y-0.5">
            <h3 className="text-sm font-semibold text-gray-900">Need Help?</h3>
            <p className="text-xs text-gray-500">Chat with our host team</p>
          </div>
        </div>
        <button className="bg-orange-600/10 text-orange-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-orange-600/20 transition-colors">
          Chat Now
        </button>
      </div>

      {/* Popular Destinations */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="text-lg font-bold text-gray-900">Popular Destinations</h2>
          <button className="text-xs font-bold text-primary hover:underline">View all</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-5 px-5">
          {POPULAR_DESTINATIONS.map((dest) => (
            <motion.div 
              key={dest.name} 
              whileHover={{ scale: 1.02 }}
              className="min-w-[140px] space-y-3 cursor-pointer"
            >
              <div className="aspect-[3/4] rounded-[24px] overflow-hidden">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-gray-900">{dest.name}</h3>
                <p className="text-[10px] text-gray-500 font-medium">From ₹{dest.price.toLocaleString()} / night</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ActionCard({ icon, label, sub, bgColor, onClick }: { icon: React.ReactNode, label: string, sub: string, bgColor: string, onClick?: () => void }) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`${bgColor} p-5 rounded-[24px] flex flex-col items-start gap-4 text-left transition-transform`}
    >
      <div className="p-2 bg-white rounded-xl shadow-sm">
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-bold text-gray-900">{label}</h3>
        <p className="text-[10px] text-gray-600 font-medium">{sub}</p>
      </div>
    </motion.button>
  );
}
