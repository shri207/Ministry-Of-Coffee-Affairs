import React, { useState } from 'react';
import { CoffeeItem, CoffeeCategory, CartItem } from '../types';
import { COFFEE_MENU } from '../data/mockData';
import { Plus, Check, Info, Flame, Sparkles, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SignatureCoffeeSectionProps {
  onAddToCart: (item: CartItem) => void;
}

export const SignatureCoffeeSection: React.FC<SignatureCoffeeSectionProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<CoffeeCategory>('All');
  const [activeItemModal, setActiveItemModal] = useState<CoffeeItem | null>(null);
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  // Customization state inside detail modal
  const [selectedMilk, setSelectedMilk] = useState<'Standard Milk' | 'Oat Milk (+₹50)' | 'Almond Milk (+₹50)' | 'No Milk'>('Standard Milk');
  const [selectedSweetness, setSelectedSweetness] = useState<'Unsweetened' | 'Less Sweet (50%)' | 'Standard' | 'Extra Sweet'>('Standard');
  const [selectedTemp, setSelectedTemp] = useState<'Hot' | 'Iced'>('Hot');
  const [extraShot, setExtraShot] = useState<boolean>(false);

  const categories: CoffeeCategory[] = ['All', 'Hot Brews', 'Cold Brews', 'Signature Specialties', 'Espresso Bar'];

  const filteredCoffee = selectedCategory === 'All'
    ? COFFEE_MENU
    : COFFEE_MENU.filter(c => c.category === selectedCategory);

  const handleQuickAdd = (item: CoffeeItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const cartItem: CartItem = {
      id: `${item.id}-${Date.now()}`,
      itemType: 'coffee',
      itemId: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: 1,
      customization: {
        milk: 'Standard Milk',
        sweetness: 'Standard',
        temperature: item.category === 'Cold Brews' ? 'Iced' : 'Hot',
        extraShot: false
      }
    };
    onAddToCart(cartItem);

    // Show temporary added checkmark
    setAddedItemIds(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds(prev => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  const handleModalAdd = () => {
    if (!activeItemModal) return;
    const finalPrice = activeItemModal.price + (selectedMilk.includes('+₹50') ? 50 : 0) + (extraShot ? 40 : 0);
    const cartItem: CartItem = {
      id: `${activeItemModal.id}-${Date.now()}`,
      itemType: 'coffee',
      itemId: activeItemModal.id,
      name: activeItemModal.name,
      price: finalPrice,
      image: activeItemModal.image,
      quantity: 1,
      customization: {
        milk: selectedMilk,
        sweetness: selectedSweetness,
        temperature: selectedTemp,
        extraShot
      }
    };
    onAddToCart(cartItem);
    setActiveItemModal(null);
  };

  return (
    <section id="coffee" className="py-24 bg-[#2A1408] relative overflow-hidden border-t border-[#C89B52]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-xs font-inter uppercase tracking-[0.25em] text-[#C89B52] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Handcrafted Coffee Menu</span>
          </div>
          <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-[#F6F1EA]">
            Signature Coffee Creations
          </h2>
          <p className="font-manrope text-base text-[#BFAE97] mt-4 font-light">
            Sourced from single-origin estates in Karnataka, roasted to perfection, and extracted with mathematical precision.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center space-x-2 sm:space-x-3 overflow-x-auto no-scrollbar pb-6 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-inter uppercase tracking-wider font-semibold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#C89B52] text-[#2A1408] shadow-lg gold-glow'
                  : 'bg-[#3B1F10]/80 text-[#E8D8C3] hover:text-[#C89B52] border border-[#C89B52]/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Coffee Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredCoffee.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={() => {
                setActiveItemModal(item);
                setSelectedTemp(item.category === 'Cold Brews' ? 'Iced' : 'Hot');
              }}
              className="group glass-panel rounded-2xl overflow-hidden border border-[#C89B52]/20 hover:border-[#C89B52]/60 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Image & Badges */}
                <div className="relative h-56 overflow-hidden bg-[#1C0D05]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A1408] via-transparent to-transparent opacity-80" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {item.isBestSeller && (
                      <span className="px-2.5 py-1 rounded-full bg-[#C89B52] text-[#2A1408] text-[10px] font-inter font-bold tracking-wider uppercase shadow-md">
                        ★ Best Seller
                      </span>
                    )}
                    {item.isNew && (
                      <span className="px-2.5 py-1 rounded-full bg-[#6E8B57] text-[#FFFFFF] text-[10px] font-inter font-bold tracking-wider uppercase shadow-md">
                        New
                      </span>
                    )}
                  </div>

                  {/* Origin Tag */}
                  <span className="absolute bottom-3 left-3 text-[11px] font-manrope font-medium text-[#E8D8C3] bg-[#2A1408]/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-[#C89B52]/20">
                    {item.origin}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex justify-between items-start mb-1.5">
                    <h3 className="font-playfair text-xl font-bold text-[#F6F1EA] group-hover:text-[#C89B52] transition-colors">
                      {item.name}
                    </h3>
                    <span className="font-inter font-bold text-lg text-[#C89B52] ml-2">
                      ₹{item.price}
                    </span>
                  </div>

                  <p className="font-manrope text-xs text-[#BFAE97] line-clamp-2 mb-4 font-light">
                    {item.description}
                  </p>

                  {/* Intensity Meter & Tasting Notes */}
                  <div className="space-y-2.5 mb-2 pt-2 border-t border-[#3B1F10]">
                    <div className="flex items-center justify-between text-[11px] text-[#BFAE97]">
                      <span>Intensity:</span>
                      <div className="flex space-x-1">
                        {[1, 2, 3, 4, 5].map((bean) => (
                          <div
                            key={bean}
                            className={`w-2 h-2 rounded-full ${
                              bean <= item.intensity ? 'bg-[#C89B52]' : 'bg-[#3B1F10]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {item.flavorNotes.map((note) => (
                        <span
                          key={note}
                          className="text-[10px] font-manrope text-[#E8D8C3] bg-[#3B1F10] px-2 py-0.5 rounded border border-[#C89B52]/10"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="p-5 pt-0">
                <button
                  onClick={(e) => handleQuickAdd(item, e)}
                  className={`w-full py-2.5 rounded-xl font-inter text-xs tracking-wider uppercase font-bold transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    addedItemIds[item.id]
                      ? 'bg-[#6E8B57] text-[#FFFFFF]'
                      : 'bg-[#3B1F10] hover:bg-[#C89B52] text-[#F6F1EA] hover:text-[#2A1408] border border-[#C89B52]/30'
                  }`}
                >
                  {addedItemIds[item.id] ? (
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

      {/* Coffee Customization Detail Modal */}
      <AnimatePresence>
        {activeItemModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C0D05]/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-panel-gold rounded-3xl border border-[#C89B52]/40 max-w-lg w-full overflow-hidden shadow-2xl relative"
            >
              {/* Header Image */}
              <div className="relative h-60">
                <img
                  src={activeItemModal.image}
                  alt={activeItemModal.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A1408] via-transparent to-transparent" />
                <button
                  onClick={() => setActiveItemModal(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#2A1408]/80 text-[#F6F1EA] flex items-center justify-center hover:text-[#C89B52] transition-colors cursor-pointer border border-[#C89B52]/30"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto no-scrollbar">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-playfair text-2xl font-bold text-[#F6F1EA]">
                      {activeItemModal.name}
                    </h3>
                    <span className="font-inter font-bold text-xl text-[#C89B52]">
                      ₹{activeItemModal.price}
                    </span>
                  </div>
                  <p className="font-manrope text-xs text-[#C89B52] mt-0.5 italic">
                    {activeItemModal.tagline}
                  </p>
                  <p className="font-manrope text-sm text-[#BFAE97] mt-2 font-light">
                    {activeItemModal.description}
                  </p>
                </div>

                {/* Customizations */}
                <div className="space-y-4 pt-3 border-t border-[#3B1F10]">
                  <h4 className="font-inter text-xs font-bold uppercase tracking-wider text-[#E8D8C3]">
                    Customize Your Cup
                  </h4>

                  {/* Temperature */}
                  <div>
                    <label className="block text-xs text-[#BFAE97] mb-1.5 font-manrope">Serving Temperature</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Hot', 'Iced'].map((temp) => (
                        <button
                          key={temp}
                          onClick={() => setSelectedTemp(temp as 'Hot' | 'Iced')}
                          className={`py-2 rounded-xl text-xs font-inter font-semibold border transition-all cursor-pointer ${
                            selectedTemp === temp
                              ? 'bg-[#C89B52] text-[#2A1408] border-[#C89B52]'
                              : 'bg-[#3B1F10] text-[#E8D8C3] border-[#C89B52]/20'
                          }`}
                        >
                          {temp === 'Hot' ? '☕ Hot Brew' : '🧊 Over Ice'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Choice of Milk */}
                  <div>
                    <label className="block text-xs text-[#BFAE97] mb-1.5 font-manrope">Choice of Milk</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        'Standard Milk',
                        'Oat Milk (+₹50)',
                        'Almond Milk (+₹50)',
                        'No Milk'
                      ].map((milk) => (
                        <button
                          key={milk}
                          onClick={() => setSelectedMilk(milk as any)}
                          className={`py-2 px-3 rounded-xl text-xs font-inter font-medium text-left border transition-all cursor-pointer ${
                            selectedMilk === milk
                              ? 'bg-[#C89B52]/20 text-[#C89B52] border-[#C89B52]'
                              : 'bg-[#3B1F10] text-[#BFAE97] border-[#C89B52]/10'
                          }`}
                        >
                          {milk}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Extra Shot Option */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#3B1F10] border border-[#C89B52]/20">
                    <div>
                      <div className="text-xs font-semibold text-[#F6F1EA] font-inter">Add Extra Double Shot Espresso</div>
                      <div className="text-[11px] text-[#BFAE97] font-manrope">+₹40 for intense richness</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={extraShot}
                      onChange={(e) => setExtraShot(e.target.checked)}
                      className="w-5 h-5 accent-[#C89B52] cursor-pointer"
                    />
                  </div>
                </div>

                {/* Final Add Button */}
                <button
                  onClick={handleModalAdd}
                  className="w-full py-3.5 rounded-xl bg-[#C89B52] text-[#2A1408] font-inter text-xs tracking-widest uppercase font-bold hover:bg-[#e8ba72] transition-colors gold-glow cursor-pointer mt-4"
                >
                  Add to Order • ₹
                  {activeItemModal.price +
                    (selectedMilk.includes('+₹50') ? 50 : 0) +
                    (extraShot ? 40 : 0)}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
