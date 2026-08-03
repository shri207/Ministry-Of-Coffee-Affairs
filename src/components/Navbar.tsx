import React, { useState, useEffect } from 'react';
import { ShoppingBag, Calendar, Menu as MenuIcon, X, Sparkles, MapPin, Clock, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/mockData';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
  onOpenAIBarista: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenReservation,
  onOpenAIBarista,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Coffee', href: '#coffee' },
    { name: 'Culinary', href: '#food' },
    { name: 'Experience', href: '#experience' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Visit Us', href: '#visit' },
  ];

  return (
    <>
      {/* Top Banner for Late Night & Location */}
      <div className="bg-[#1C0D05] text-[#BFAE97] text-xs py-2 px-4 border-b border-[#C89B52]/10 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center font-manrope">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-[#E8D8C3]">
              <MapPin className="w-3.5 h-3.5 text-[#C89B52] mr-1.5" />
              100 Feet Road, Madhapur, Hyderabad
            </span>
            <span className="flex items-center">
              <Clock className="w-3.5 h-3.5 text-[#C89B52] mr-1.5" />
              Open Daily: 6:00 AM – 3:00 AM (Late Night)
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <a href={`tel:${CAFE_INFO.phone}`} className="hover:text-[#C89B52] transition-colors flex items-center">
              <Phone className="w-3.5 h-3.5 mr-1 text-[#C89B52]" />
              {CAFE_INFO.phone}
            </a>
            <button
              onClick={onOpenAIBarista}
              className="inline-flex items-center text-[#C89B52] hover:text-[#E8D8C3] font-medium transition-colors cursor-pointer bg-[#C89B52]/10 px-2.5 py-0.5 rounded-full border border-[#C89B52]/20"
            >
              <Sparkles className="w-3 h-3 mr-1 animate-pulse" />
              MOCA AI Sommelier
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`fixed top-0 sm:top-[33px] left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav py-3.5 shadow-2xl'
            : 'bg-gradient-to-b from-[#2A1408]/90 via-[#2A1408]/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-3 group cursor-pointer">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#3B1F10] border border-[#C89B52]/40 flex items-center justify-center p-1.5 gold-glow transition-transform duration-300 group-hover:scale-105">
              {/* Lion motif SVG matching brand icon */}
              <svg viewBox="0 0 100 100" className="w-full h-full fill-[#C89B52]">
                <path d="M50 10 C30 10 15 25 15 45 C15 65 30 85 50 90 C70 85 85 65 85 45 C85 25 70 10 50 10 Z M50 25 C60 25 70 35 70 45 C70 55 60 70 50 78 C40 70 30 55 30 45 C30 35 40 25 50 25 Z" />
                <circle cx="50" cy="40" r="8" fill="#F6F1EA" />
              </svg>
            </div>
            <div>
              <span className="block font-playfair font-bold text-lg sm:text-xl tracking-wider text-[#F6F1EA] group-hover:text-[#C89B52] transition-colors leading-tight">
                MINISTRY OF COFFEE
              </span>
              <span className="block font-inter text-[10px] sm:text-xs tracking-[0.25em] text-[#C89B52] uppercase font-semibold">
                AFFAIRS • HYDERABAD
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-inter text-xs tracking-wider uppercase font-medium text-[#E8D8C3] hover:text-[#C89B52] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C89B52] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* AI Assistant Button (mobile & desktop) */}
            <button
              onClick={onOpenAIBarista}
              className="p-2 sm:px-3 sm:py-2 rounded-xl bg-[#3B1F10]/80 border border-[#C89B52]/30 text-[#C89B52] hover:bg-[#C89B52] hover:text-[#2A1408] transition-all flex items-center space-x-1.5 text-xs font-inter font-semibold cursor-pointer"
              title="Ask MOCA AI Barista"
            >
              <Sparkles className="w-4 h-4 text-[#C89B52] group-hover:text-[#2A1408]" />
              <span className="hidden md:inline">AI Barista</span>
            </button>

            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-[#3B1F10] border border-[#C89B52]/30 text-[#F6F1EA] hover:border-[#C89B52] transition-colors cursor-pointer group"
              aria-label="View Order Cart"
            >
              <ShoppingBag className="w-5 h-5 text-[#E8D8C3] group-hover:text-[#C89B52] transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#C89B52] text-[#2A1408] text-[10px] font-bold flex items-center justify-center animate-bounce shadow-md">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Table Reservation Button */}
            <button
              onClick={onOpenReservation}
              className="hidden sm:inline-flex items-center px-4 py-2.5 rounded-xl bg-[#C89B52] text-[#2A1408] font-inter text-xs tracking-wider uppercase font-semibold hover:bg-[#e8ba72] transition-all shadow-md hover:shadow-[#C89B52]/20 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              Reserve Table
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-[#3B1F10] border border-[#C89B52]/20 text-[#E8D8C3] hover:text-[#C89B52] cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden glass-panel-gold border-t border-[#C89B52]/20 px-6 py-6 mt-3 space-y-4 animate-in slide-in-from-top duration-300">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-cormorant text-xl text-[#F6F1EA] hover:text-[#C89B52] py-1 border-b border-[#3B1F10]"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-2 flex flex-col space-y-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="w-full py-3 rounded-xl bg-[#C89B52] text-[#2A1408] font-inter text-xs tracking-wider uppercase font-bold text-center flex items-center justify-center"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Reserve Table Now
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAIBarista();
                }}
                className="w-full py-2.5 rounded-xl bg-[#3B1F10] border border-[#C89B52]/40 text-[#C89B52] font-inter text-xs tracking-wider uppercase font-semibold text-center flex items-center justify-center"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Ask MOCA AI Sommelier
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
