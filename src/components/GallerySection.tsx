import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem } from '../types';
import { Sparkles, Maximize2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Coffee', 'Interior', 'Outdoor', 'Food', 'Desserts', 'Brewing'];

  const filteredItems = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(g => g.category === selectedCategory);

  return (
    <section id="gallery" className="py-24 bg-[#2A1408] relative overflow-hidden border-t border-[#C89B52]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-xs font-inter uppercase tracking-[0.25em] text-[#C89B52] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visual Journal</span>
          </div>
          <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-[#F6F1EA]">
            Moments at Ministry Of Coffee Affairs
          </h2>
          <p className="font-manrope text-base text-[#BFAE97] mt-4 font-light">
            A glimpse into our golden hour lighting, hand-poured latte art, warm timber interiors, and vibrant community.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center space-x-2 sm:space-x-3 overflow-x-auto no-scrollbar pb-6 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-inter uppercase tracking-wider font-semibold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#C89B52] text-[#2A1408] shadow-lg gold-glow'
                  : 'bg-[#3B1F10]/80 text-[#E8D8C3] hover:text-[#C89B52] border border-[#C89B52]/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              onClick={() => setLightboxItem(item)}
              className="group relative h-72 rounded-2xl overflow-hidden border border-[#C89B52]/20 cursor-pointer shadow-xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A1408] via-[#2A1408]/30 to-transparent opacity-60 group-hover:opacity-85 transition-opacity" />

              {/* Hover Overlay Content */}
              <div className="absolute inset-0 p-5 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-inter uppercase tracking-widest text-[#2A1408] bg-[#C89B52] px-2.5 py-0.5 rounded-full font-bold">
                    {item.category}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#2A1408]/80 text-[#C89B52] flex items-center justify-center border border-[#C89B52]/40">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <h3 className="font-playfair text-lg font-bold text-[#F6F1EA]">
                    {item.title}
                  </h3>
                  <p className="font-manrope text-xs text-[#E8D8C3] mt-1 line-clamp-2 font-light">
                    {item.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C0D05]/90 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden glass-panel-gold border border-[#C89B52]/40 shadow-2xl"
            >
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#2A1408]/80 text-[#F6F1EA] flex items-center justify-center hover:text-[#C89B52] transition-colors border border-[#C89B52]/40 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-[60vh]">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 bg-[#2A1408]">
                <span className="text-[10px] font-inter uppercase tracking-widest text-[#C89B52] bg-[#C89B52]/10 px-2.5 py-1 rounded-full border border-[#C89B52]/20">
                  {lightboxItem.category}
                </span>
                <h3 className="font-playfair text-2xl font-bold text-[#F6F1EA] mt-2">
                  {lightboxItem.title}
                </h3>
                <p className="font-manrope text-sm text-[#BFAE97] mt-1 font-light">
                  {lightboxItem.caption}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
