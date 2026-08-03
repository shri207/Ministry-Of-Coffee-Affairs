import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SignatureCoffeeSection } from './components/SignatureCoffeeSection';
import { SignatureFoodSection } from './components/SignatureFoodSection';
import { ExperienceSection } from './components/ExperienceSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { VisitSection } from './components/VisitSection';
import { Footer } from './components/Footer';

import { TableReservationModal } from './components/TableReservationModal';
import { OrderCartDrawer } from './components/OrderCartDrawer';
import { AIBaristaModal } from './components/AIBaristaModal';

import { CartItem } from './types';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAIBaristaOpen, setIsAIBaristaOpen] = useState(false);

  const handleAddToCart = (newItem: CartItem) => {
    setCart((prevCart) => {
      // Check if exact same item & customization exists
      const existingIdx = prevCart.findIndex(
        (i) => i.itemId === newItem.itemId && JSON.stringify(i.customization) === JSON.stringify(newItem.customization)
      );

      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += newItem.quantity;
        return updated;
      } else {
        return [...prevCart, newItem];
      }
    });
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== cartItemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#2A1408] text-[#F6F1EA] font-manrope selection:bg-[#C89B52] selection:text-[#2A1408]">
      {/* Navigation Bar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenReservation={() => setIsReservationOpen(true)}
        onOpenAIBarista={() => setIsAIBaristaOpen(true)}
      />

      {/* Main Sections */}
      <main>
        <Hero
          onOpenReservation={() => setIsReservationOpen(true)}
          onOpenAIBarista={() => setIsAIBaristaOpen(true)}
        />

        <AboutSection />

        <SignatureCoffeeSection onAddToCart={handleAddToCart} />

        <SignatureFoodSection onAddToCart={handleAddToCart} />

        <ExperienceSection />

        <WhyChooseUs />

        <GallerySection />

        <TestimonialsSection />

        <VisitSection onOpenReservation={() => setIsReservationOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <TableReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      <OrderCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <AIBaristaModal
        isOpen={isAIBaristaOpen}
        onClose={() => setIsAIBaristaOpen(false)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
