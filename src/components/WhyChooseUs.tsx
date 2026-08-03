import React from 'react';
import { Coffee, Armchair, Wifi, Moon, Sun, Truck, Car, Smile, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      icon: Coffee,
      title: 'Freshly Brewed Specialty Coffee',
      desc: '100% Arabica & Robusta beans harvested from high-altitude estates in Coorg & Chikmagalur.'
    },
    {
      icon: Armchair,
      title: 'Ergonomic & Comfortable Seating',
      desc: 'Plush leather armchairs, communal wooden tables, and spacious seating arrangements.'
    },
    {
      icon: Wifi,
      title: 'Ultra-Fast 500Mbps Free Wi-Fi',
      desc: 'Dedicated enterprise fiber Wi-Fi with dedicated power outlets at every desk.'
    },
    {
      icon: Moon,
      title: 'Late Night Culture (Till 3 AM)',
      desc: 'Fueling night owls, creators, and late-night coffee dates in Madhapur.'
    },
    {
      icon: Sun,
      title: 'Alfresco Outdoor Terrace',
      desc: 'Enjoy evening breezes and warm ambient fairy lighting under the stars.'
    },
    {
      icon: Truck,
      title: 'Express Local Delivery',
      desc: 'Hot coffee & food delivered straight to your home or office in Madhapur & Hitech City.'
    },
    {
      icon: Car,
      title: 'Convenient Drive-Through & Pickup',
      desc: 'Grab your morning Flat White or late-night takeaway without leaving your vehicle.'
    },
    {
      icon: Smile,
      title: 'Warm & Knowledgeable Staff',
      desc: 'Certified baristas passionate about crafting your coffee exactly the way you like it.'
    }
  ];

  return (
    <section className="py-24 bg-[#3B1F10]/30 relative overflow-hidden border-t border-[#C89B52]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-inter uppercase tracking-[0.25em] text-[#C89B52] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The MOCA Distinction</span>
          </div>
          <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-[#F6F1EA]">
            Why Coffee Lovers Choose Us
          </h2>
          <p className="font-manrope text-base text-[#BFAE97] mt-4 font-light">
            We go beyond standard coffee shops to create a boutique experience tailored for comfort, productivity, and taste.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group p-6 rounded-2xl glass-panel border border-[#C89B52]/15 hover:border-[#C89B52]/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-[#3B1F10] border border-[#C89B52]/30 text-[#C89B52] group-hover:bg-[#C89B52] group-hover:text-[#2A1408] transition-all duration-300 flex items-center justify-center mb-5 gold-glow">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="font-playfair text-lg font-bold text-[#F6F1EA] mb-2 group-hover:text-[#C89B52] transition-colors">
                  {item.title}
                </h3>

                <p className="font-manrope text-xs text-[#BFAE97] leading-relaxed font-light">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
