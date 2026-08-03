import React from 'react';
import { Star, Coffee, Clock, ArrowDown, Sparkles, MapPin, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenReservation: () => void;
  onOpenAIBarista: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation, onOpenAIBarista }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#2A1408]">
      {/* Background Image Overlay with subtle cinematic zoom animation */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-10000 ease-out"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=2000')`,
          }}
        />
        {/* Dark Espresso Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A1408] via-[#2A1408]/75 to-[#2A1408]/60" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#2A1408]/40 to-[#2A1408]" />
      </div>

      {/* Floating Coffee Beans / Dust particle accents */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        <div className="absolute top-1/4 left-10 w-2 h-2 rounded-full bg-[#C89B52]/30 blur-[1px] animate-pulse" />
        <div className="absolute top-1/3 right-12 w-3 h-3 rounded-full bg-[#C89B52]/20 blur-[2px]" />
        <div className="absolute bottom-1/3 left-1/4 w-2 h-2 rounded-full bg-[#E8D8C3]/20 blur-[1px]" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 sm:pt-16">
        {/* Top Tagline Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-panel border border-[#C89B52]/30 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#6E8B57] animate-ping" />
          <span className="text-xs font-inter font-semibold tracking-widest text-[#E8D8C3] uppercase">
            Madhapur, Hyderabad • Open Daily Till 3:00 AM
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-playfair text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-[#F6F1EA] tracking-tight max-w-5xl mx-auto leading-[1.1] mb-6 drop-shadow-lg"
        >
          Every Great Conversation <br className="hidden sm:inline" />
          <span className="italic font-cormorant font-normal text-[#C89B52] underline decoration-[#C89B52]/30 underline-offset-8">
            Begins With Coffee.
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-manrope text-base sm:text-xl text-[#BFAE97] max-w-2xl mx-auto font-light leading-relaxed mb-10"
        >
          Premium handcrafted coffee, artisanal continental culinary delights, cozy corners, and a late-night workspace you will never want to leave.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16"
        >
          <button
            onClick={onOpenReservation}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#C89B52] text-[#2A1408] font-inter text-xs tracking-widest uppercase font-bold hover:bg-[#e8ba72] transition-all transform hover:-translate-y-0.5 gold-glow cursor-pointer flex items-center justify-center space-x-2"
          >
            <span>Reserve Table</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <a
            href="#coffee"
            className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel text-[#F6F1EA] border border-[#C89B52]/40 font-inter text-xs tracking-widest uppercase font-semibold hover:border-[#C89B52] hover:text-[#C89B52] transition-all cursor-pointer flex items-center justify-center space-x-2"
          >
            <Coffee className="w-4 h-4 text-[#C89B52]" />
            <span>Explore Menu</span>
          </a>

          <button
            onClick={onOpenAIBarista}
            className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#3B1F10]/80 text-[#C89B52] border border-[#C89B52]/30 font-inter text-xs tracking-wider uppercase font-semibold hover:bg-[#C89B52]/10 transition-all cursor-pointer flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-4 h-4 text-[#C89B52] animate-pulse" />
            <span>AI Sommelier</span>
          </button>
        </motion.div>

        {/* Floating Social Badge / Key Highlights */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="inline-grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 p-4 sm:p-6 rounded-2xl glass-panel-gold border border-[#C89B52]/30 shadow-2xl max-w-4xl mx-auto"
        >
          <div className="flex items-center space-x-3 text-left">
            <div className="p-2.5 rounded-xl bg-[#C89B52]/15 text-[#C89B52]">
              <Star className="w-5 h-5 fill-[#C89B52]" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#F6F1EA]">4.8 / 5.0 Rating</div>
              <div className="text-xs text-[#BFAE97]">680+ Local Reviews</div>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-left">
            <div className="p-2.5 rounded-xl bg-[#C89B52]/15 text-[#C89B52]">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#F6F1EA]">Open Till 3 AM</div>
              <div className="text-xs text-[#BFAE97]">Late Night Caffeine</div>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-left">
            <div className="p-2.5 rounded-xl bg-[#C89B52]/15 text-[#C89B52]">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#F6F1EA]">Single-Origin</div>
              <div className="text-xs text-[#BFAE97]">Hand-Selected Beans</div>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-left">
            <div className="p-2.5 rounded-xl bg-[#C89B52]/15 text-[#C89B52]">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#F6F1EA]">Madhapur Hub</div>
              <div className="text-xs text-[#BFAE97]">100 Feet Road</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 text-center hidden md:block">
        <a href="#about" className="inline-flex flex-col items-center text-[#BFAE97] hover:text-[#C89B52] transition-colors">
          <span className="text-[10px] font-inter uppercase tracking-widest mb-1.5">Discover MOCA</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-[#C89B52]" />
        </a>
      </div>
    </section>
  );
};
