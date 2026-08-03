import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, ShoppingBag, Plus, Minus, Trash2, CheckCircle, ArrowRight, Tag, Truck, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OrderCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

export const OrderCartDrawer: React.FC<OrderCartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [fulfillmentType, setFulfillmentType] = useState<'Dine-In' | 'Takeaway / Drive-Through' | 'Madhapur Delivery'>('Dine-In');
  const [tableOrAddress, setTableOrAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');
  const [isPlaced, setIsPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const deliveryFee = fulfillmentType === 'Madhapur Delivery' ? 40 : 0;
  const grandTotal = Math.max(0, subtotal - discountAmount + deliveryFee);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'MOCA20') {
      setDiscountPercent(20);
      setPromoMessage('20% MOCA Welcome Discount Applied!');
    } else if (promoCode.trim().toUpperCase() === 'MIDNIGHT') {
      setDiscountPercent(15);
      setPromoMessage('15% Late Night Craving Offer Applied!');
    } else {
      setPromoMessage('Invalid Code. Try "MOCA20"');
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const num = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(num);
    setIsPlaced(true);
  };

  const handleDone = () => {
    setIsPlaced(false);
    onClearCart();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#1C0D05]/80 backdrop-blur-sm"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-[#2A1408] border-l border-[#C89B52]/30 shadow-2xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#3B1F10] flex items-center justify-between glass-panel">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-[#C89B52]" />
                <h3 className="font-playfair text-xl font-bold text-[#F6F1EA]">
                  Your MOCA Order
                </h3>
                <span className="text-xs font-inter font-bold bg-[#C89B52] text-[#2A1408] px-2 py-0.5 rounded-full">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </div>
              <button
                onClick={onClose}
                className="text-[#BFAE97] hover:text-[#F6F1EA] cursor-pointer p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
              {isPlaced ? (
                /* Order Tracking Confirmation */
                <div className="py-8 text-center space-y-5">
                  <div className="w-16 h-16 rounded-full bg-[#6E8B57]/20 border border-[#6E8B57] text-[#6E8B57] mx-auto flex items-center justify-center">
                    <CheckCircle className="w-10 h-10" />
                  </div>

                  <div>
                    <span className="text-xs font-inter uppercase tracking-widest text-[#C89B52]">
                      Order Sent to Baristas
                    </span>
                    <h3 className="font-playfair text-2xl font-bold text-[#F6F1EA] mt-1">
                      Order #{orderNumber}
                    </h3>
                  </div>

                  <p className="font-manrope text-xs text-[#BFAE97]">
                    Our baristas in Madhapur are crafting your items right now. Estimated completion time: <strong className="text-[#F6F1EA]">12-15 minutes</strong>.
                  </p>

                  <div className="p-4 rounded-2xl bg-[#3B1F10] text-left text-xs font-manrope space-y-2">
                    <div className="flex justify-between font-bold text-[#F6F1EA]">
                      <span>Fulfillment:</span>
                      <span className="text-[#C89B52]">{fulfillmentType}</span>
                    </div>
                    {tableOrAddress && (
                      <div className="flex justify-between text-[#BFAE97]">
                        <span>Details:</span>
                        <span className="text-[#E8D8C3]">{tableOrAddress}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-bold text-[#F6F1EA] pt-2 border-t border-[#2A1408]">
                      <span>Total Paid:</span>
                      <span className="text-[#C89B52]">₹{grandTotal}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleDone}
                    className="w-full py-3.5 rounded-xl bg-[#C89B52] text-[#2A1408] font-inter text-xs font-bold uppercase tracking-widest hover:bg-[#e8ba72] transition-colors gold-glow cursor-pointer"
                  >
                    Back to Coffee Journal
                  </button>
                </div>
              ) : cart.length === 0 ? (
                /* Empty Cart */
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#3B1F10] border border-[#C89B52]/20 text-[#C89B52] mx-auto flex items-center justify-center">
                    <Coffee className="w-8 h-8" />
                  </div>
                  <h4 className="font-playfair text-xl font-bold text-[#F6F1EA]">
                    Your Order Basket is Empty
                  </h4>
                  <p className="font-manrope text-xs text-[#BFAE97] max-w-xs mx-auto">
                    Explore our Flat White, Salted Caramel Coffee, or Chicken Alfredo Pasta and add items to your cart.
                  </p>
                </div>
              ) : (
                /* Cart Items List */
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-[#3B1F10]/70 border border-[#C89B52]/20 flex items-center space-x-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover border border-[#C89B52]/20"
                      />

                      <div className="flex-1 min-w-0">
                        <h4 className="font-playfair font-bold text-sm text-[#F6F1EA] truncate">
                          {item.name}
                        </h4>
                        <div className="text-[11px] font-manrope text-[#C89B52]">
                          ₹{item.price} each
                        </div>

                        {/* Customization pills */}
                        {item.customization && (
                          <div className="text-[10px] text-[#BFAE97] font-manrope space-x-1 mt-0.5 truncate">
                            {item.customization.temperature && <span>• {item.customization.temperature}</span>}
                            {item.customization.milk && <span>• {item.customization.milk}</span>}
                            {item.customization.extraShot && <span>• Extra Shot</span>}
                          </div>
                        )}
                      </div>

                      {/* Quantity buttons */}
                      <div className="flex items-center space-x-2 bg-[#2A1408] p-1 rounded-xl border border-[#C89B52]/20">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1 text-[#E8D8C3] hover:text-[#C89B52] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-inter font-bold text-xs text-[#F6F1EA] w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1 text-[#E8D8C3] hover:text-[#C89B52] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[#BFAE97] hover:text-[#8B3A3A] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  {/* Fulfillment Type Toggle */}
                  <div className="pt-4 border-t border-[#3B1F10] space-y-3">
                    <label className="block text-xs font-inter font-semibold text-[#E8D8C3]">
                      How would you like your order?
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        'Dine-In',
                        'Takeaway / Drive-Through',
                        'Madhapur Delivery'
                      ].map((type) => (
                        <button
                          key={type}
                          onClick={() => setFulfillmentType(type as any)}
                          className={`py-2 px-1 text-[10px] font-inter font-bold uppercase tracking-wider rounded-xl border text-center transition-all cursor-pointer ${
                            fulfillmentType === type
                              ? 'bg-[#C89B52] text-[#2A1408] border-[#C89B52]'
                              : 'bg-[#3B1F10] text-[#BFAE97] border-[#C89B52]/20'
                          }`}
                        >
                          {type.split(' ')[0]}
                        </button>
                      ))}
                    </div>

                    <div>
                      <input
                        type="text"
                        value={tableOrAddress}
                        onChange={(e) => setTableOrAddress(e.target.value)}
                        placeholder={
                          fulfillmentType === 'Dine-In'
                            ? 'Table Number (e.g. Table 04)'
                            : fulfillmentType === 'Madhapur Delivery'
                            ? 'Delivery Address in Madhapur / Hitech City'
                            : 'Vehicle Number or Pickup Name'
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-[#3B1F10] border border-[#C89B52]/30 text-[#F6F1EA] text-xs focus:outline-none focus:border-[#C89B52]"
                      />
                    </div>
                  </div>

                  {/* Promo Code Input */}
                  <div className="pt-2">
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder='Promo Code (e.g. "MOCA20")'
                        className="flex-1 px-3 py-2 rounded-xl bg-[#3B1F10] border border-[#C89B52]/30 text-[#F6F1EA] text-xs focus:outline-none focus:border-[#C89B52] uppercase"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="px-4 py-2 rounded-xl bg-[#3B1F10] border border-[#C89B52]/40 text-[#C89B52] font-inter text-xs font-semibold hover:bg-[#C89B52] hover:text-[#2A1408] transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoMessage && (
                      <p className={`text-[11px] font-manrope mt-1 ${discountPercent > 0 ? 'text-[#6E8B57]' : 'text-[#8B3A3A]'}`}>
                        {promoMessage}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Calculation & Checkout */}
            {!isPlaced && cart.length > 0 && (
              <div className="p-6 border-t border-[#3B1F10] bg-[#1C0D05]/80 space-y-3">
                <div className="space-y-1.5 font-manrope text-xs">
                  <div className="flex justify-between text-[#BFAE97]">
                    <span>Items Subtotal:</span>
                    <span className="text-[#F6F1EA]">₹{subtotal}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#6E8B57]">
                      <span>Discount ({discountPercent}%):</span>
                      <span>-₹{discountAmount}</span>
                    </div>
                  )}

                  {deliveryFee > 0 && (
                    <div className="flex justify-between text-[#BFAE97]">
                      <span>Delivery Fee:</span>
                      <span>+₹{deliveryFee}</span>
                    </div>
                  )}

                  <div className="flex justify-between font-inter font-bold text-base text-[#F6F1EA] pt-2 border-t border-[#3B1F10]">
                    <span>Grand Total:</span>
                    <span className="text-[#C89B52]">₹{grandTotal}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 rounded-xl bg-[#C89B52] text-[#2A1408] font-inter text-xs font-bold uppercase tracking-widest hover:bg-[#e8ba72] transition-colors gold-glow cursor-pointer flex items-center justify-center space-x-2"
                >
                  <span>Place Order Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
