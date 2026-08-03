import React, { useState } from 'react';
import { X, Sparkles, Send, Coffee, Utensils, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COFFEE_MENU, FOOD_MENU } from '../data/mockData';
import { CartItem } from '../types';

interface AIBaristaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

interface Message {
  sender: 'user' | 'barista';
  text: string;
  recommendedDrinkId?: string;
  recommendedFoodId?: string;
}

export const AIBaristaModal: React.FC<AIBaristaModalProps> = ({ isOpen, onClose, onAddToCart }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'barista',
      text: "Greetings! I am your MOCA AI Barista Sommelier. Tell me your mood, taste preference, or what you are working on, and I'll curate the perfect coffee & food pairing for you."
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const quickPrompts = [
    'Sweet cold coffee for late night work',
    'Best coffee to pair with Chicken Alfredo Pasta',
    'Low caffeine drink with floral notes',
    'Strong espresso shot to wake up'
  ];

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg: Message = { sender: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    if (!queryText) setInputQuery('');
    setLoading(true);

    try {
      // Call server route if available, or generate barista recommendation
      const response = await fetch('/api/barista-recommend', {
        method: 'POST',
        headers: { 'Content-[#Type]': 'application/json' },
        body: JSON.stringify({ prompt: textToSend })
      });

      if (response.ok) {
        const data = await response.json();
        setMessages(prev => [
          ...prev,
          {
            sender: 'barista',
            text: data.reply,
            recommendedDrinkId: data.recommendedDrinkId,
            recommendedFoodId: data.recommendedFoodId
          }
        ]);
      } else {
        throw new Error('Fallback to client sommelier');
      }
    } catch {
      // Intelligent fallback matching MOCA menu
      setTimeout(() => {
        let reply = '';
        let drinkId = 'c2';
        let foodId = 'f5';

        const q = textToSend.toLowerCase();
        if (q.includes('late night') || q.includes('work') || q.includes('sweet') || q.includes('cold')) {
          reply = "For late-night focus with a delicious sweet touch, I recommend our Salted Caramel Coffee or MOCA Iced Cold Coffee! Paired with our New York Baked Cheesecake, it keeps your energy steady and your palate delighted.";
          drinkId = 'c2';
          foodId = 'f5';
        } else if (q.includes('alfredo') || q.includes('pasta') || q.includes('pair')) {
          reply = "Chicken Alfredo Pasta features a rich Parmigiano cream sauce. The absolute best match is our Flat White—its velvety microfoam and double ristretto cut through the richness beautifully!";
          drinkId = 'c1';
          foodId = 'f1';
        } else if (q.includes('floral') || q.includes('low caffeine') || q.includes('light')) {
          reply = "You'll adore our Single Origin Pour Over (Ethiopia Yirgacheffe G1) or Rose Cold Brew! They offer delicate damask rose, bergamot, and peach notes with a crisp, clean finish.";
          drinkId = 'c3';
          foodId = 'f7';
        } else {
          reply = "An excellent choice! At MOCA, our double-shot Flat White with an Artisanal Sourdough Avocado Toast or Gourmet Smash Burger creates an unforgettable cafe experience.";
          drinkId = 'c1';
          foodId = 'f4';
        }

        setMessages(prev => [
          ...prev,
          {
            sender: 'barista',
            text: reply,
            recommendedDrinkId: drinkId,
            recommendedFoodId: foodId
          }
        ]);
        setLoading(false);
      }, 700);
      return;
    } finally {
      setLoading(false);
    }
  };

  const handleAddDrink = (drinkId: string) => {
    const item = COFFEE_MENU.find(c => c.id === drinkId);
    if (!item) return;
    onAddToCart({
      id: `${item.id}-${Date.now()}`,
      itemType: 'coffee',
      itemId: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: 1
    });
  };

  const handleAddFood = (foodId: string) => {
    const item = FOOD_MENU.find(f => f.id === foodId);
    if (!item) return;
    onAddToCart({
      id: `${item.id}-${Date.now()}`,
      itemType: 'food',
      itemId: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: 1
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C0D05]/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="glass-panel-gold rounded-3xl border border-[#C89B52]/40 max-w-xl w-full shadow-2xl flex flex-col h-[80vh] overflow-hidden"
        >
          {/* Header */}
          <div className="p-5 border-b border-[#3B1F10] bg-[#2A1408] flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-[#3B1F10] border border-[#C89B52]/40 text-[#C89B52] flex items-center justify-center gold-glow">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-playfair font-bold text-lg text-[#F6F1EA]">
                  MOCA AI Barista Sommelier
                </h3>
                <p className="font-manrope text-[11px] text-[#C89B52]">
                  Powered by Gemini Coffee Knowledge
                </p>
              </div>
            </div>
            <button onClick={onClose} className="text-[#BFAE97] hover:text-[#F6F1EA] cursor-pointer">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-4 rounded-2xl text-xs font-manrope leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#C89B52] text-[#2A1408] font-semibold rounded-br-none'
                      : 'bg-[#3B1F10] text-[#F6F1EA] border border-[#C89B52]/20 rounded-bl-none'
                  }`}
                >
                  {m.text}
                </div>

                {/* Recommendations actions */}
                {m.recommendedDrinkId && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(() => {
                      const drink = COFFEE_MENU.find(c => c.id === m.recommendedDrinkId);
                      if (!drink) return null;
                      return (
                        <button
                          onClick={() => handleAddDrink(drink.id)}
                          className="px-3 py-2 rounded-xl bg-[#C89B52]/20 border border-[#C89B52] text-[#C89B52] hover:bg-[#C89B52] hover:text-[#2A1408] text-[11px] font-inter font-bold uppercase transition-colors flex items-center space-x-1.5 cursor-pointer"
                        >
                          <Coffee className="w-3.5 h-3.5" />
                          <span>Add {drink.name} (₹{drink.price})</span>
                        </button>
                      );
                    })()}

                    {m.recommendedFoodId && (() => {
                      const food = FOOD_MENU.find(f => f.id === m.recommendedFoodId);
                      if (!food) return null;
                      return (
                        <button
                          onClick={() => handleAddFood(food.id)}
                          className="px-3 py-2 rounded-xl bg-[#3B1F10] border border-[#C89B52]/40 text-[#E8D8C3] hover:border-[#C89B52] hover:text-[#C89B52] text-[11px] font-inter font-bold uppercase transition-colors flex items-center space-x-1.5 cursor-pointer"
                        >
                          <Utensils className="w-3.5 h-3.5" />
                          <span>Add {food.name} (₹{food.price})</span>
                        </button>
                      );
                    })()}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center space-x-2 text-xs text-[#C89B52] font-manrope italic">
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Barista is thinking...</span>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="px-5 py-2 border-t border-[#3B1F10] bg-[#2A1408]/60 overflow-x-auto no-scrollbar flex space-x-2">
            {quickPrompts.map((p) => (
              <button
                key={p}
                onClick={() => handleSend(p)}
                className="px-3 py-1.5 rounded-full bg-[#3B1F10] text-[#BFAE97] hover:text-[#C89B52] border border-[#C89B52]/20 text-[10px] font-manrope whitespace-nowrap cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-4 border-t border-[#3B1F10] bg-[#2A1408] flex items-center space-x-2">
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask for recommendations, coffee origins, or pairings..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#3B1F10] border border-[#C89B52]/30 text-[#F6F1EA] text-xs focus:outline-none focus:border-[#C89B52]"
            />
            <button
              onClick={() => handleSend()}
              className="p-2.5 rounded-xl bg-[#C89B52] text-[#2A1408] hover:bg-[#e8ba72] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
