import React from 'react';
import { CAFE_INFO } from '../data/mockData';
import { MapPin, Clock, Phone, Mail, Navigation, Calendar, ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface VisitSectionProps {
  onOpenReservation: () => void;
}

export const VisitSection: React.FC<VisitSectionProps> = ({ onOpenReservation }) => {
  return (
    <section id="visit" className="py-24 bg-[#2A1408] relative overflow-hidden border-t border-[#C89B52]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-inter uppercase tracking-[0.25em] text-[#C89B52] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Find Us in Madhapur</span>
          </div>
          <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-[#F6F1EA]">
            Visit Ministry Of Coffee Affairs
          </h2>
          <p className="font-manrope text-base text-[#BFAE97] mt-4 font-light">
            Conveniently located on 100 Feet Road in Mega Hills, Madhapur—minutes away from Mindspace, Hitech City, and Jubilee Hills.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 p-8 rounded-3xl glass-panel-gold border border-[#C89B52]/40 flex flex-col justify-between space-y-8 shadow-2xl"
          >
            <div className="space-y-6">
              <div>
                <span className="text-xs font-inter uppercase tracking-widest text-[#C89B52] font-semibold">
                  Location & Hours
                </span>
                <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-[#F6F1EA] mt-1">
                  Madhapur Flagship
                </h3>
              </div>

              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-[#C89B52]/20 text-[#C89B52] shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-inter font-bold text-sm text-[#F6F1EA]">Address</h4>
                  <p className="font-manrope text-xs text-[#BFAE97] mt-1 leading-relaxed">
                    {CAFE_INFO.address}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-[#C89B52]/20 text-[#C89B52] shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-inter font-bold text-sm text-[#F6F1EA]">Operating Hours</h4>
                  <p className="font-manrope text-xs text-[#6E8B57] font-semibold mt-1">
                    Open Daily: 6:00 AM – 3:00 AM (Late Night)
                  </p>
                  <p className="font-manrope text-[11px] text-[#BFAE97] mt-0.5">
                    Full menu & kitchen available till closing.
                  </p>
                </div>
              </div>

              {/* Phone & Email */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-[#C89B52]/20 text-[#C89B52] shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-inter font-bold text-sm text-[#F6F1EA]">Contact & Reservations</h4>
                  <a href={`tel:${CAFE_INFO.phone}`} className="font-manrope text-xs text-[#C89B52] hover:underline block mt-1">
                    {CAFE_INFO.phone}
                  </a>
                  <a href={`mailto:${CAFE_INFO.email}`} className="font-manrope text-xs text-[#BFAE97] hover:underline block mt-0.5">
                    {CAFE_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-4 border-t border-[#3B1F10]">
              <button
                onClick={onOpenReservation}
                className="w-full py-3.5 rounded-xl bg-[#C89B52] text-[#2A1408] font-inter text-xs font-bold uppercase tracking-wider hover:bg-[#e8ba72] transition-colors gold-glow cursor-pointer flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Table Online</span>
              </button>

              <a
                href={CAFE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl bg-[#3B1F10] text-[#E8D8C3] border border-[#C89B52]/30 font-inter text-xs font-semibold uppercase tracking-wider text-center hover:border-[#C89B52] transition-colors flex items-center justify-center space-x-2"
              >
                <Navigation className="w-4 h-4 text-[#C89B52]" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Embedded Map Simulation */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#C89B52]/30 relative min-h-[400px] shadow-2xl bg-[#1C0D05]"
          >
            {/* Embedded Google Maps iframe */}
            <iframe
              title="Ministry Of Coffee Affairs Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.417066068694!2d78.3842183!3d17.4431871!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9158f8e02d8d%3A0x8bb9d5d886470381!2sMadhapur%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '450px', filter: 'brightness(0.85) contrast(1.1) invert(0.9) hue-rotate(180deg)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer"
            />

            {/* Custom Floating Card on Map */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel-gold border border-[#C89B52]/40 hidden sm:flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-[#C89B52] text-[#2A1408] font-bold flex items-center justify-center font-playfair">
                  M
                </div>
                <div>
                  <h4 className="font-playfair font-bold text-sm text-[#F6F1EA]">Ministry Of Coffee Affairs</h4>
                  <p className="font-manrope text-xs text-[#BFAE97]">Platinum Heights, 100 Feet Road, Madhapur</p>
                </div>
              </div>

              <a
                href={CAFE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#C89B52] text-[#2A1408] font-inter text-[11px] font-bold uppercase tracking-wider hover:bg-[#e8ba72] transition-colors"
              >
                Directions
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
