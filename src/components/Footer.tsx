import React, { useState } from 'react';
import { CAFE_INFO } from '../data/mockData';
import { Coffee, MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 3000);
  };

  return (
    <footer className="bg-[#1C0D05] text-[#BFAE97] pt-20 pb-12 border-t border-[#C89B52]/20 font-manrope">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#3B1F10]">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-[#3B1F10] border border-[#C89B52]/40 flex items-center justify-center p-1.5 gold-glow">
                <svg viewBox="0 0 100 100" className="w-full h-full fill-[#C89B52]">
                  <path d="M50 10 C30 10 15 25 15 45 C15 65 30 85 50 90 C70 85 85 65 85 45 C85 25 70 10 50 10 Z M50 25 C60 25 70 35 70 45 C70 55 60 70 50 78 C40 70 30 55 30 45 C30 35 40 25 50 25 Z" />
                  <circle cx="50" cy="40" r="8" fill="#F6F1EA" />
                </svg>
              </div>
              <div>
                <span className="block font-playfair font-bold text-xl text-[#F6F1EA] leading-tight">
                  MINISTRY OF COFFEE
                </span>
                <span className="block font-inter text-[10px] tracking-[0.25em] text-[#C89B52] uppercase font-semibold">
                  AFFAIRS • MADHAPUR
                </span>
              </div>
            </div>

            <p className="text-xs text-[#BFAE97] leading-relaxed font-light max-w-sm">
              Hyderabad’s premier boutique coffee destination. Handcrafted single-origin coffee, continental eats, cozy Scandinavian interiors, and late-night sessions till 3 AM.
            </p>

            {/* Hours Pill */}
            <div className="p-3 rounded-xl bg-[#2A1408] border border-[#C89B52]/20 inline-flex items-center space-x-2 text-xs">
              <Clock className="w-4 h-4 text-[#C89B52]" />
              <span className="text-[#E8D8C3] font-semibold">Open Daily: 6:00 AM – 3:00 AM</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-playfair text-lg font-bold text-[#F6F1EA]">Quick Links</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#about" className="hover:text-[#C89B52] transition-colors">Our Story</a></li>
              <li><a href="#coffee" className="hover:text-[#C89B52] transition-colors">Signature Coffee</a></li>
              <li><a href="#food" className="hover:text-[#C89B52] transition-colors">Continental Food</a></li>
              <li><a href="#experience" className="hover:text-[#C89B52] transition-colors">The Experience</a></li>
              <li><a href="#gallery" className="hover:text-[#C89B52] transition-colors">Visual Journal</a></li>
              <li><a href="#reviews" className="hover:text-[#C89B52] transition-colors">Customer Reviews</a></li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-playfair text-lg font-bold text-[#F6F1EA]">Find Us</h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#C89B52] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Platinum Heights, 100 Feet Road, SBH Officers Colony, Mega Hills, Madhapur, Hyderabad, Telangana 500081
                </span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#C89B52]" />
                <a href={`tel:${CAFE_INFO.phone}`} className="hover:text-[#C89B52]">{CAFE_INFO.phone}</a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#C89B52]" />
                <a href={`mailto:${CAFE_INFO.email}`} className="hover:text-[#C89B52]">{CAFE_INFO.email}</a>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-playfair text-lg font-bold text-[#F6F1EA]">The Coffee Journal</h4>
            <p className="text-xs text-[#BFAE97] font-light">
              Receive invitations to secret tasting sessions, barista masterclasses, and late-night specials.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-[#6E8B57]/20 border border-[#6E8B57] text-[#6E8B57] text-xs flex items-center space-x-2 font-semibold">
                <Check className="w-4 h-4" />
                <span>Welcome to the MOCA Society!</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex space-x-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2.5 rounded-xl bg-[#2A1408] border border-[#C89B52]/30 text-[#F6F1EA] text-xs focus:outline-none focus:border-[#C89B52]"
                />
                <button
                  type="submit"
                  className="p-2.5 rounded-xl bg-[#C89B52] text-[#2A1408] hover:bg-[#e8ba72] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#BFAE97]/70 space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} Ministry Of Coffee Affairs (MOCA), Madhapur. All Rights Reserved.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-[#C89B52]">Privacy Policy</a>
            <a href="#" className="hover:text-[#C89B52]">Terms of Service</a>
            <a href="#" className="hover:text-[#C89B52]">Instagram</a>
            <a href="#" className="hover:text-[#C89B52]">Google Reviews</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
