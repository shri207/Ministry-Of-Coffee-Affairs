import React, { useState } from 'react';
import { ReservationDetails } from '../types';
import { X, Calendar, Clock, Users, MapPin, CheckCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TableReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TableReservationModal: React.FC<TableReservationModalProps> = ({ isOpen, onClose }) => {
  const [form, setForm] = useState<ReservationDetails>({
    name: '',
    phone: '',
    email: '',
    guests: 2,
    date: new Date().toISOString().split('T')[0],
    timeSlot: '08:00 PM',
    seatingPreference: 'Cozy Indoor Lounge',
    occasion: 'Casual Meetup',
    specialRequests: ''
  });

  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  const timeSlots = [
    '08:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM',
    '08:00 PM', '10:00 PM (Late Night)', '12:00 AM (Late Night)', '01:30 AM (Late Night)'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const code = `MOCA-RES-${randomNum}`;
    setConfirmationCode(code);
  };

  const handleReset = () => {
    setConfirmationCode(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C0D05]/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="glass-panel-gold rounded-3xl border border-[#C89B52]/40 p-6 sm:p-8 max-w-xl w-full shadow-2xl relative max-h-[90vh] overflow-y-auto no-scrollbar"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-[#BFAE97] hover:text-[#F6F1EA] cursor-pointer p-1"
          >
            <X className="w-6 h-6" />
          </button>

          {confirmationCode ? (
            /* Confirmation Screen */
            <div className="py-8 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#6E8B57]/20 border border-[#6E8B57] text-[#6E8B57] mx-auto flex items-center justify-center">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-inter uppercase tracking-widest text-[#C89B52]">
                  Reservation Confirmed
                </span>
                <h3 className="font-playfair text-3xl font-bold text-[#F6F1EA] mt-1">
                  We Look Forward to Welcoming You!
                </h3>
              </div>

              <div className="p-5 rounded-2xl bg-[#2A1408] border border-[#C89B52]/30 text-left space-y-3 font-manrope text-xs">
                <div className="flex justify-between border-b border-[#3B1F10] pb-2">
                  <span className="text-[#BFAE97]">Booking Reference:</span>
                  <span className="font-bold text-[#C89B52] font-inter">{confirmationCode}</span>
                </div>
                <div className="flex justify-between border-b border-[#3B1F10] pb-2">
                  <span className="text-[#BFAE97]">Guest Name:</span>
                  <span className="text-[#F6F1EA] font-semibold">{form.name}</span>
                </div>
                <div className="flex justify-between border-b border-[#3B1F10] pb-2">
                  <span className="text-[#BFAE97]">Date & Time:</span>
                  <span className="text-[#F6F1EA] font-semibold">{form.date} at {form.timeSlot}</span>
                </div>
                <div className="flex justify-between border-b border-[#3B1F10] pb-2">
                  <span className="text-[#BFAE97]">Guests & Seating:</span>
                  <span className="text-[#F6F1EA] font-semibold">{form.guests} Guests • {form.seatingPreference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#BFAE97]">Location:</span>
                  <span className="text-[#E8D8C3]">Madhapur 100 Feet Rd</span>
                </div>
              </div>

              <p className="font-manrope text-xs text-[#BFAE97] leading-relaxed">
                A confirmation SMS & email has been dispatched to {form.phone}. If you need to make changes, call us at +91 98765 43210.
              </p>

              <button
                onClick={handleReset}
                className="w-full py-3.5 rounded-xl bg-[#C89B52] text-[#2A1408] font-inter text-xs font-bold uppercase tracking-widest hover:bg-[#e8ba72] transition-colors gold-glow cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            /* Reservation Form */
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <div className="inline-flex items-center space-x-1.5 text-xs font-inter uppercase tracking-widest text-[#C89B52] mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Reserve Table</span>
                </div>
                <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-[#F6F1EA]">
                  Ministry Of Coffee Affairs
                </h3>
                <p className="font-manrope text-xs text-[#BFAE97] mt-1">
                  Guarantee your favorite table or work corner in Madhapur.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-inter font-semibold text-[#E8D8C3] mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Vikram Sharma"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#2A1408] border border-[#C89B52]/30 text-[#F6F1EA] text-sm focus:outline-none focus:border-[#C89B52]"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-inter font-semibold text-[#E8D8C3] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#2A1408] border border-[#C89B52]/30 text-[#F6F1EA] text-sm focus:outline-none focus:border-[#C89B52]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Date */}
                <div>
                  <label className="block text-xs font-inter font-semibold text-[#E8D8C3] mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#2A1408] border border-[#C89B52]/30 text-[#F6F1EA] text-xs focus:outline-none focus:border-[#C89B52]"
                  />
                </div>

                {/* Guests */}
                <div>
                  <label className="block text-xs font-inter font-semibold text-[#E8D8C3] mb-1">
                    Guests
                  </label>
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#2A1408] border border-[#C89B52]/30 text-[#F6F1EA] text-xs focus:outline-none focus:border-[#C89B52]"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((g) => (
                      <option key={g} value={g} className="bg-[#2A1408] text-[#F6F1EA]">
                        {g} {g === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Time Slot */}
                <div>
                  <label className="block text-xs font-inter font-semibold text-[#E8D8C3] mb-1">
                    Time Slot
                  </label>
                  <select
                    value={form.timeSlot}
                    onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#2A1408] border border-[#C89B52]/30 text-[#F6F1EA] text-xs focus:outline-none focus:border-[#C89B52]"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot} className="bg-[#2A1408] text-[#F6F1EA]">
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Seating Preference */}
              <div>
                <label className="block text-xs font-inter font-semibold text-[#E8D8C3] mb-1">
                  Seating Area Preference
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Cozy Indoor Lounge',
                    'Outdoor Terrace',
                    'Work Corner (with Power)',
                    'Barista Counter'
                  ].map((pref) => (
                    <button
                      type="button"
                      key={pref}
                      onClick={() => setForm({ ...form, seatingPreference: pref as any })}
                      className={`py-2 px-3 rounded-xl text-xs font-inter font-medium text-left border transition-all cursor-pointer ${
                        form.seatingPreference === pref
                          ? 'bg-[#C89B52] text-[#2A1408] border-[#C89B52] font-bold'
                          : 'bg-[#2A1408] text-[#BFAE97] border-[#C89B52]/20'
                      }`}
                    >
                      {pref}
                    </button>
                  ))}
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-inter font-semibold text-[#E8D8C3] mb-1">
                  Special Requests / Occasion
                </label>
                <input
                  type="text"
                  value={form.specialRequests}
                  onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
                  placeholder="e.g. Quiet corner for laptop work / Birthday celebration"
                  className="w-full px-4 py-2 rounded-xl bg-[#2A1408] border border-[#C89B52]/30 text-[#F6F1EA] text-xs focus:outline-none focus:border-[#C89B52]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#C89B52] text-[#2A1408] font-inter text-xs font-bold uppercase tracking-widest hover:bg-[#e8ba72] transition-colors gold-glow cursor-pointer"
              >
                Confirm Table Reservation
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
