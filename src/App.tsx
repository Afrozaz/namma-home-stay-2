import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Layout from './components/Layout';
import HomeScreen from './components/HomeScreen';
import StaysScreen from './components/StaysScreen';
import ExperiencesScreen from './components/ExperiencesScreen';
import AIAssistant from './components/AIAssistant';
import { Stay } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [selectedStay, setSelectedStay] = useState<Stay | null>(null);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen onNavigate={setActiveTab} onAssistantClick={() => setIsAssistantOpen(true)} />;
      case 'stays':
        return <StaysScreen onSelectStay={setSelectedStay} />;
      case 'experiences':
        return <ExperiencesScreen />;
      case 'bookings':
        return <EmptyState title="My Bookings" message="You don't have any upcoming trips. Namma awaits your visit!" />;
      case 'profile':
        return <EmptyState title="Profile" message="Please sign in to view your profile and saved stays." />;
      default:
        return <HomeScreen onNavigate={setActiveTab} onAssistantClick={() => setIsAssistantOpen(true)} />;
    }
  };

  return (
    <>
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        <AnimatePresence mode="wait">
          <div key={activeTab}>
            {renderContent()}
          </div>
        </AnimatePresence>
      </Layout>

      {/* Overlays */}
      <AnimatePresence>
        {isAssistantOpen && (
          <AIAssistant onClose={() => setIsAssistantOpen(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedStay && (
          <StayDetail stay={selectedStay} onClose={() => setSelectedStay(null)} />
        )}
      </AnimatePresence>
    </>
  );
}

function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="px-5 pt-12 text-center space-y-4 flex flex-col items-center justify-center h-[70vh]">
      <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center">
        <span className="text-3xl">🧳</span>
      </div>
      <div className="space-y-2">
        <h2 className="text-2xl font-bold serif text-gray-900">{title}</h2>
        <p className="text-sm text-gray-500 max-w-[240px] mx-auto leading-relaxed">{message}</p>
      </div>
      <button className="bg-primary text-white px-8 py-3 rounded-2xl text-sm font-bold shadow-lg shadow-primary/20">
        Explore Now
      </button>
    </div>
  );
}

import { X, MapPin, Star, ShieldCheck, Heart, Share2, Coffee, Wifi, Flame, MoveRight } from 'lucide-react';

function StayDetail({ stay, onClose }: { stay: Stay; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[110] bg-black/60 flex flex-col justify-end">
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="bg-background-warm w-full max-w-md mx-auto h-[90vh] rounded-t-[40px] flex flex-col overflow-hidden"
      >
        {/* Banner */}
        <div className="relative h-72 flex-shrink-0">
          <img src={stay.image} alt={stay.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <button 
            onClick={onClose}
            className="absolute top-6 left-6 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40"
          >
            <X size={20} />
          </button>
          <div className="absolute top-6 right-6 flex gap-2">
            <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40">
              <Share2 size={18} />
            </button>
            <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40">
              <Heart size={18} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8 no-scrollbar">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold serif text-gray-900">{stay.name}</h2>
                <div className="flex items-center gap-1.5 text-gray-500 text-sm font-medium">
                  <MapPin size={14} className="text-primary" />
                  <span>{stay.location}</span>
                </div>
              </div>
              <div className="bg-primary/5 px-3 py-2 rounded-2xl flex flex-col items-center">
                <div className="flex items-center gap-1 text-primary">
                  <Star size={14} fill="currentColor" />
                  <span className="text-sm font-bold">{stay.rating}</span>
                </div>
                <span className="text-[10px] text-primary/60 font-medium">Reviews</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-medium text-emerald-600 bg-emerald-50 px-4 py-3 rounded-2xl border border-emerald-100">
              <ShieldCheck size={16} />
              <span>Safety Verified • COVID-19 Standards</span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-bold text-gray-900">About the stay</h3>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              {stay.description} You'll experience the warmth of namma culture with home-cooked meals prepared with love by our hosts.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Amenities</h3>
            <div className="grid grid-cols-2 gap-4">
              {stay.amenities.map(amenity => (
                <div key={amenity} className="flex items-center gap-3 text-xs font-bold text-gray-700 bg-white p-3 rounded-2xl shadow-sm">
                   {amenity.includes('Coffee') || amenity.includes('Plantation') ? <Coffee size={14} className="text-amber-600" /> : 
                    amenity.includes('Wifi') ? <Wifi size={14} className="text-blue-600" /> : 
                    amenity.includes('Campfire') || amenity.includes('Hot') ? <Flame size={14} className="text-rose-600" /> : 
                    <Navigation size={14} className="text-primary" />}
                   {amenity}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-white border-t border-gray-100 flex items-center justify-between shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
          <div className="space-y-0.5">
            <p className="text-xs text-gray-400 font-medium">Total price</p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-primary">₹{stay.pricePerNight.toLocaleString()}</span>
              <span className="text-xs text-gray-500 font-medium">/ night</span>
            </div>
          </div>
          <button className="bg-primary text-white px-8 py-4 rounded-3xl text-sm font-bold flex items-center gap-2 hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
            Book Stay
            <MoveRight size={18} />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
