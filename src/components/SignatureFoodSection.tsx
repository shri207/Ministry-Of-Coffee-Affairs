import React, { useState } from 'react';
import { FoodItem, FoodCategory, CartItem } from '../types';
import { FOOD_MENU } from '../data/mockData';
import { Plus, Check, Clock, Utensils, Sparkles, Coffee } from 'lucide-react';
import { motion } from 'motion/react';

interface SignatureFoodSectionProps {
  onAddToCart: (item: CartItem) => void;
}

export const SignatureFoodSection: React.FC<SignatureFoodSectionProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('All');
  const [addedFoodIds, setAddedFoodIds] = useState<Record<string, boolean>>({});

  const categories: FoodCategory[] = ['All', 'Pasta & Rice', 'Pizzas & Burgers', 'Sides & Bites', 'Desserts'];

  const filteredFood = selectedCategory === 'All'
    ? FOOD_MENU
    : FOOD_MENU.filter(f => f.category === selectedCategory);

  const handleAddFood = (item: FoodItem) => {
    const cartItem: CartItem = {
      id: `${item.id}-${Date.now()}`,
      itemType: 'food',
      itemId: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: 1
    };
    onAddToCart(cartItem);

    setAddedFoodIds(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedFoodIds(prev => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  return (
    <section id="food" className="py-24 bg-[#3B1F10]/40 relative overflow-hidden border-t border-[#C89B52]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-xs font-inter uppercase tracking-[0.25em] text-[#C89B52] mb-3">
            <Utensils className="w-3.5 h-3.5" />
            <span>Continental Culinary Excellence</span>
          </div>
          <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-[#F6F1EA]">
            Signature Food & Artisanal Bakes
          </h2>
          <p className="font-manrope text-base text-[#BFAE97] mt-4 font-light">
            Designed to complement our coffee profile. Prepared fresh with imported Italian cheeses, hand-pulled pastas, and house bakes.
          </p>
        </div>

        {/* Categories */}
        <div className="flex items-center justify-center space-x-2 sm:space-x-3 overflow-x-auto no-scrollbar pb-6 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-inter uppercase tracking-wider font-semibold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#C89B52] text-[#2A1408] shadow-lg gold-glow'
                  : 'bg-[#2A1408]/80 text-[#E8D8C3] hover:text-[#C89B52] border border-[#C89B52]/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Food Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredFood.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group glass-panel rounded-2xl overflow-hidden border border-[#C89B52]/20 hover:border-[#C89B52]/60 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-[#1C0D05]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A1408] via-transparent to-transparent opacity-80" />

                  {/* Dietary Badge */}
                  <div className="absolute top-3 left-3 flex items-center space-x-1.5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-inter font-bold tracking-wider uppercase shadow-md ${
                        item.dietary === 'Veg'
                          ? 'bg-[#6E8B57] text-[#FFFFFF]'
                          : item.dietary === 'Chef Special'
                          ? 'bg-[#C89B52] text-[#2A1408]'
                          : 'bg-[#8B3A3A] text-[#FFFFFF]'
                      }`}
                    >
                      {item.dietary}
                    </span>
                    {item.isBestSeller && (
                      <span className="px-2.5 py-1 rounded-full bg-[#C89B52] text-[#2A1408] text-[10px] font-inter font-bold uppercase shadow-md">
                        ★ Chef Pick
                      </span>
                    )}
                  </div>

                  {/* Prep time */}
                  <span className="absolute bottom-3 right-3 text-[10px] font-manrope font-medium text-[#E8D8C3] bg-[#2A1408]/80 backdrop-blur-md px-2 py-0.5 rounded border border-[#C89B52]/20 flex items-center">
                    <Clock className="w-3 h-3 mr-1 text-[#C89B52]" />
                    {item.prepTimeMinutes} mins
                  </span>
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex justify-between items-start mb-1.5">
                    <h3 className="font-playfair text-lg font-bold text-[#F6F1EA] group-hover:text-[#C89B52] transition-colors">
                      {item.name}
                    </h3>
                    <span className="font-inter font-bold text-lg text-[#C89B52] ml-2 shrink-0">
                      ₹{item.price}
                    </span>
                  </div>

                  <p className="font-manrope text-xs text-[#BFAE97] line-clamp-2 mb-3 font-light">
                    {item.description}
                  </p>

                  {/* Coffee Pairing Suggestion */}
                  {item.pairingCoffeeName && (
                    <div className="p-2.5 rounded-xl bg-[#2A1408]/80 border border-[#C89B52]/20 text-[11px] font-manrope text-[#E8D8C3] flex items-center">
                      <Coffee className="w-3.5 h-3.5 text-[#C89B52] mr-2 shrink-0" />
                      <span>
                        Pairs best with <strong className="text-[#C89B52] font-semibold">{item.pairingCoffeeName}</strong>
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => handleAddFood(item)}
                  className={`w-full py-2.5 rounded-xl font-inter text-xs tracking-wider uppercase font-bold transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    addedFoodIds[item.id]
                      ? 'bg-[#6E8B57] text-[#FFFFFF]'
                      : 'bg-[#3B1F10] hover:bg-[#C89B52] text-[#F6F1EA] hover:text-[#2A1408] border border-[#C89B52]/30'
                  }`}
                >
                  {addedFoodIds[item.id] ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Order</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Add to Order</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
