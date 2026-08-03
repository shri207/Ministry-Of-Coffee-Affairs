import React from 'react';
import { Coffee, Utensils, Laptop, Dices, Moon, Heart, Sparkles, Wifi, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export const ExperienceSection: React.FC = () => {
  const experiences = [
    {
      icon: Coffee,
      title: 'Freshly Brewed Specialty Coffee',
      desc: 'Single-origin beans roasted specifically for MOCA. Precision extraction for espresso, cold brews, and pour overs.',
      tag: 'Crafted Daily'
    },
    {
      icon: Utensils,
      title: 'Continental Culinary Delights',
      desc: 'Hand-pulled Alfredo pastas, wood-fired sourdough pizzas, smash burgers, and baked cheesecake made in-house.',
      tag: 'Made Fresh'
    },
    {
      icon: Laptop,
      title: 'Perfect Work Café Atmosphere',
      desc: 'Ergonomic seating, universal power outlets at every desk, 500Mbps fiber Wi-Fi, and quiet work nooks.',
      tag: 'High-Speed Wi-Fi'
    },
    {
      icon: Dices,
      title: 'Curated Board Games Library',
      desc: 'Over 30+ classic and strategy board games for relaxed catchups with friends and colleagues.',
      tag: 'Community Fun'
    },
    {
      icon: Moon,
      title: 'Late-Night Destination (Open Till 3 AM)',
      desc: 'Hyderabad’s premier late-night coffee venue. Fuel your midnight coding, creative projects, or quiet evening conversations.',
      tag: 'Daily 6 AM – 3 AM'
    },
    {
      icon: Heart,
      title: 'Warm & Welcoming Ambience',
      desc: 'Scandinavian timber textures, ambient golden warm lighting, alfresco outdoor terrace, and friendly baristas.',
      tag: 'Scandinavian Interior'
    }
  ];

  return (
    <section id="experience" className="py-24 bg-[#2A1408] relative overflow-hidden border-t border-[#C89B52]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-inter uppercase tracking-[0.25em] text-[#C89B52] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The MOCA Atmosphere</span>
          </div>
          <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-[#F6F1EA]">
            Designed for Coffee, Work & Conversation
          </h2>
          <p className="font-manrope text-base text-[#BFAE97] mt-4 font-light">
            Every detail—from the acoustic balance to the custom warm lighting—is curated to elevate your café experience.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, idx) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-8 rounded-2xl glass-panel border border-[#C89B52]/20 hover:border-[#C89B52]/60 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-4 rounded-2xl bg-[#3B1F10] border border-[#C89B52]/30 text-[#C89B52] group-hover:bg-[#C89B52] group-hover:text-[#2A1408] transition-all duration-300 gold-glow">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[10px] font-inter uppercase font-semibold tracking-wider text-[#C89B52] bg-[#C89B52]/10 px-3 py-1 rounded-full border border-[#C89B52]/20">
                      {exp.tag}
                    </span>
                  </div>

                  <h3 className="font-playfair text-xl font-bold text-[#F6F1EA] mb-3 group-hover:text-[#C89B52] transition-colors">
                    {exp.title}
                  </h3>

                  <p className="font-manrope text-sm text-[#BFAE97] leading-relaxed font-light">
                    {exp.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#3B1F10] flex items-center text-xs font-inter font-semibold text-[#C89B52] group-hover:text-[#F6F1EA] transition-colors">
                  <span>Experience MOCA</span>
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Large Feature Banner for Work & Late Night */}
        <div className="mt-16 rounded-3xl overflow-hidden glass-panel-gold border border-[#C89B52]/40 p-8 sm:p-12 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="px-3 py-1 rounded-full bg-[#6E8B57]/20 border border-[#6E8B57]/40 text-[#6E8B57] text-xs font-inter font-bold uppercase tracking-widest">
                Night Owls & Remote Creators Welcome
              </span>
              <h3 className="font-playfair text-2xl sm:text-4xl font-bold text-[#F6F1EA]">
                Need a High-Focus Workspace at Midnight?
              </h3>
              <p className="font-manrope text-sm sm:text-base text-[#BFAE97] font-light max-w-2xl">
                Unlike traditional cafes that close early, MOCA operates daily from <strong className="text-[#F6F1EA]">6:00 AM until 3:00 AM</strong>. Enjoy comfortable ergonomic seats, uninterrupted high-speed internet, power points, and freshly brewed coffee round the clock.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <a
                href="#visit"
                className="px-6 py-3.5 rounded-xl bg-[#C89B52] text-[#2A1408] font-inter text-xs font-bold uppercase tracking-wider text-center hover:bg-[#e8ba72] transition-colors gold-glow"
              >
                Get Directions to MOCA
              </a>
              <a
                href="#visit"
                className="px-6 py-3.5 rounded-xl bg-[#3B1F10] text-[#E8D8C3] border border-[#C89B52]/30 font-inter text-xs font-semibold uppercase tracking-wider text-center hover:border-[#C89B52] transition-colors"
              >
                View Midnight Menu
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
