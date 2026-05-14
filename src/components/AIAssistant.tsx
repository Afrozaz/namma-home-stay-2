import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, X, ChevronLeft, User, Bot } from 'lucide-react';
import { getTravelAdvice } from '../services/gemini';
import { Message } from '../types';

interface AIAssistantProps {
  onClose: () => void;
}

export default function AIAssistant({ onClose }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Namaskara! I am Namma Assistant. How can I help you plan your South Indian getaway today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const fullHistory = [...messages, userMsg];
    const response = await getTravelAdvice(fullHistory);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      className="fixed inset-0 z-[100] bg-background-warm flex flex-col mx-auto max-w-md"
    >
      {/* Header */}
      <header className="px-5 pt-12 pb-6 bg-white border-b border-gray-100 flex items-center justify-between">
        <button onClick={onClose} className="p-2 -ml-2 text-gray-500 hover:text-gray-900">
          <ChevronLeft size={24} />
        </button>
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-primary fill-primary/20" />
            <span className="font-bold text-gray-900 serif text-lg">Namma Assistant</span>
          </div>
          <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Online</span>
        </div>
        <div className="w-10" /> {/* Spacer */}
      </header>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-5 space-y-6 no-scrollbar"
      >
        {messages.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-white shadow-sm text-primary'}`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-4 rounded-3xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-primary text-white rounded-tr-none' 
                  : 'bg-white text-gray-800 shadow-sm rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-primary">
              <Bot size={16} />
            </div>
            <div className="p-4 bg-white text-gray-400 shadow-sm rounded-3xl rounded-tl-none flex gap-1 items-center">
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-5 bg-white border-t border-gray-100 mb-2">
        <div className="relative flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about stays or local culture..."
            className="w-full bg-gray-50 py-4 pl-5 pr-14 rounded-3xl text-sm outline-none focus:ring-2 focus:ring-primary/20"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-2.5 bg-primary text-white rounded-2xl disabled:opacity-50 transition-opacity"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-[10px] text-gray-400 text-center mt-3 font-medium">
          Namma Assistant can help with itineraries, food, and stays.
        </p>
      </div>
    </motion.div>
  );
}
