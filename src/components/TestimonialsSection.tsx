import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Testimonial, ReviewSubmission } from '../types';
import { Star, Quote, Sparkles, Plus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const TestimonialsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Testimonial[]>(TESTIMONIALS);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newReview, setNewReview] = useState<ReviewSubmission>({
    name: '',
    role: '',
    rating: 5,
    review: '',
    favoriteItem: 'Salted Caramel Coffee'
  });
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.review) return;

    const created: Testimonial = {
      id: `review-${Date.now()}`,
      name: newReview.name,
      role: newReview.role || 'MOCA Guest',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      rating: newReview.rating,
      review: newReview.review,
      favoriteItem: newReview.favoriteItem,
      date: 'Just now'
    };

    setReviews([created, ...reviews]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowAddModal(false);
      setNewReview({ name: '', role: '', rating: 5, review: '', favoriteItem: 'Salted Caramel Coffee' });
    }, 1500);
  };

  return (
    <section id="reviews" className="py-24 bg-[#3B1F10]/40 relative overflow-hidden border-t border-[#C89B52]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-inter uppercase tracking-[0.25em] text-[#C89B52] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Customer Words</span>
            </div>
            <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-[#F6F1EA]">
              Loved by Coffee Lovers & Night Owls
            </h2>
            <p className="font-manrope text-base text-[#BFAE97] mt-3 font-light max-w-xl">
              Over 600+ verified 5-star reviews from creators, tech executives, students, and coffee aficionados across Madhapur.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="mt-6 md:mt-0 inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-[#C89B52] text-[#2A1408] font-inter text-xs uppercase font-bold tracking-wider hover:bg-[#e8ba72] transition-colors gold-glow cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Leave a Review</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl glass-panel border border-[#C89B52]/20 flex flex-col justify-between relative group hover:border-[#C89B52]/60 transition-all duration-300"
            >
              <div>
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-[#C89B52]/20 mb-3 group-hover:text-[#C89B52]/40 transition-colors" />

                {/* Rating */}
                <div className="flex space-x-1 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C89B52] text-[#C89B52]" />
                  ))}
                </div>

                {/* Text */}
                <p className="font-manrope text-sm text-[#F6F1EA] leading-relaxed font-light italic mb-4">
                  "{t.review}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#3B1F10] flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#C89B52]/40"
                  />
                  <div>
                    <h4 className="font-inter font-bold text-xs text-[#F6F1EA]">{t.name}</h4>
                    <p className="font-manrope text-[11px] text-[#BFAE97]">{t.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Add Review Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C0D05]/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-panel-gold rounded-3xl border border-[#C89B52]/40 p-6 sm:p-8 max-w-md w-full shadow-2xl relative"
            >
              <button
                onClick={() => setShowAddModal(false)}
                className="absolute top-4 right-4 text-[#BFAE97] hover:text-[#F6F1EA] cursor-pointer"
              >
                ✕
              </button>

              <h3 className="font-playfair text-2xl font-bold text-[#F6F1EA] mb-2">
                Share Your MOCA Experience
              </h3>
              <p className="font-manrope text-xs text-[#BFAE97] mb-6">
                Tell us about your favorite drink, food, or vibe.
              </p>

              {submitted ? (
                <div className="p-8 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#6E8B57] text-[#FFFFFF] mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-playfair text-xl font-bold text-[#F6F1EA]">Thank You!</h4>
                  <p className="font-manrope text-xs text-[#BFAE97]">Your review has been added to our wall.</p>
                </div>
              ) : (
                <form onSubmit={handleAddReview} className="space-y-4">
                  <div>
                    <label className="block text-xs font-inter font-semibold text-[#E8D8C3] mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={newReview.name}
                      onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                      placeholder="e.g. Rahul Verma"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#2A1408] border border-[#C89B52]/30 text-[#F6F1EA] text-sm focus:outline-none focus:border-[#C89B52]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-inter font-semibold text-[#E8D8C3] mb-1">Profession / Bio</label>
                    <input
                      type="text"
                      value={newReview.role}
                      onChange={(e) => setNewReview({ ...newReview, role: e.target.value })}
                      placeholder="e.g. Software Engineer / Madhapur Local"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#2A1408] border border-[#C89B52]/30 text-[#F6F1EA] text-sm focus:outline-none focus:border-[#C89B52]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-inter font-semibold text-[#E8D8C3] mb-1">Rating</label>
                    <div className="flex space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setNewReview({ ...newReview, rating: star })}
                          className="p-1 cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= newReview.rating ? 'fill-[#C89B52] text-[#C89B52]' : 'text-[#3B1F10]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-inter font-semibold text-[#E8D8C3] mb-1">Your Favorite Item</label>
                    <input
                      type="text"
                      value={newReview.favoriteItem}
                      onChange={(e) => setNewReview({ ...newReview, favoriteItem: e.target.value })}
                      placeholder="e.g. Salted Caramel Coffee"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#2A1408] border border-[#C89B52]/30 text-[#F6F1EA] text-sm focus:outline-none focus:border-[#C89B52]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-inter font-semibold text-[#E8D8C3] mb-1">Review *</label>
                    <textarea
                      required
                      rows={3}
                      value={newReview.review}
                      onChange={(e) => setNewReview({ ...newReview, review: e.target.value })}
                      placeholder="How was your coffee, food, or work atmosphere?"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#2A1408] border border-[#C89B52]/30 text-[#F6F1EA] text-sm focus:outline-none focus:border-[#C89B52]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#C89B52] text-[#2A1408] font-inter text-xs font-bold uppercase tracking-wider hover:bg-[#e8ba72] transition-colors cursor-pointer"
                  >
                    Submit Review
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
