import React from 'react';
import { Coffee, Wifi, Moon, Dices, Flame, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#2A1408] relative overflow-hidden border-t border-[#C89B52]/10">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#C89B52]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden border border-[#C89B52]/30 gold-glow">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200"
                alt="Ministry of Coffee Affairs Warm Scandinavian Interior"
                className="w-full h-[450px] sm:h-[540px] object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A1408] via-transparent to-transparent opacity-60" />
            </div>

            {/* Overlapping Secondary Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="absolute -bottom-8 -right-4 sm:-right-8 z-20 glass-panel-gold p-5 rounded-2xl border border-[#C89B52]/40 shadow-2xl max-w-xs hidden sm:block"
            >
              <div className="flex items-center space-x-3">
                <div className="p-3 rounded-xl bg-[#C89B52] text-[#2A1408]">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-playfair font-bold text-base text-[#F6F1EA]">Craftsmanship First</h4>
                  <p className="font-manrope text-xs text-[#BFAE97] mt-0.5">Custom roasted Chikmagalur & Coorg single-origin beans</p>
                </div>
              </div>
            </motion.div>

            {/* Accent Gold Frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-[#C89B52]/20 rounded-2xl -z-0 hidden sm:block" />
          </div>

          {/* Right Column: Storytelling Content */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="inline-flex items-center space-x-2 text-xs font-inter uppercase tracking-[0.25em] text-[#C89B52] mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The MOCA Story</span>
              </div>
              <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-[#F6F1EA] leading-tight">
                Where Coffee Excellence <br />
                <span className="italic font-cormorant font-normal text-[#C89B52]">
                  Meets Comfort & Community.
                </span>
              </h2>
            </div>

            <p className="font-manrope text-base text-[#BFAE97] leading-relaxed font-light">
              Founded in the vibrant heart of Madhapur, <strong className="text-[#F6F1EA] font-semibold">Ministry Of Coffee Affairs (MOCA)</strong> was created as a sanctuary for those who appreciate the finer nuances of coffee culture, fine continental food, and serene spaces.
            </p>

            <p className="font-manrope text-base text-[#BFAE97] leading-relaxed font-light">
              Whether you are looking for a peaceful corner with 500Mbps Wi-Fi to tackle a deep work session, catching up with close friends over board games, or seeking a cozy late-night coffee destination open until 3 AM, MOCA is designed to feel like your second home.
            </p>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#3B1F10]/60 border border-[#C89B52]/15 flex items-start space-x-3">
                <Coffee className="w-5 h-5 text-[#C89B52] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#F6F1EA] font-inter">Artisanal Brews</h4>
                  <p className="text-xs text-[#BFAE97] mt-1 font-manrope">Precision V60 pour overs, cold brews & espresso</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#3B1F10]/60 border border-[#C89B52]/15 flex items-start space-x-3">
                <Moon className="w-5 h-5 text-[#C89B52] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#F6F1EA] font-inter">Open Till 3 AM</h4>
                  <p className="text-xs text-[#BFAE97] mt-1 font-manrope">Late-night caffeine, meals & conversation</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#3B1F10]/60 border border-[#C89B52]/15 flex items-start space-x-3">
                <Wifi className="w-5 h-5 text-[#C89B52] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#F6F1EA] font-inter">Work-Friendly</h4>
                  <p className="text-xs text-[#BFAE97] mt-1 font-manrope">Dedicated sockets & ultra-fast connectivity</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#3B1F10]/60 border border-[#C89B52]/15 flex items-start space-x-3">
                <Dices className="w-5 h-5 text-[#C89B52] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#F6F1EA] font-inter">Board Games & Terrace</h4>
                  <p className="text-xs text-[#BFAE97] mt-1 font-manrope">Indoor lounge & open-air outdoor seating</p>
                </div>
              </div>
            </div>

            {/* Signature Quote */}
            <div className="p-5 rounded-2xl bg-[#3B1F10] border-l-4 border-[#C89B52] font-cormorant text-lg italic text-[#E8D8C3]">
              "Coffee is not just a drink; it's a moment of clarity, a gesture of warmth, and the start of something meaningful."
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
