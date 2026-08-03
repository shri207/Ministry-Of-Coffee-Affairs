export type CoffeeCategory = 'All' | 'Hot Brews' | 'Cold Brews' | 'Signature Specialties' | 'Espresso Bar';
export type FoodCategory = 'All' | 'Pasta & Rice' | 'Pizzas & Burgers' | 'Sides & Bites' | 'Desserts';
export type DietaryType = 'Veg' | 'Non-Veg' | 'Vegan' | 'Chef Special';

export interface CoffeeItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  category: CoffeeCategory;
  intensity: number; // 1 to 5
  roast: 'Light' | 'Medium' | 'Medium-Dark' | 'Dark';
  origin: string;
  flavorNotes: string[];
  image: string;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export interface FoodItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  category: FoodCategory;
  dietary: DietaryType;
  pairingCoffeeId?: string;
  pairingCoffeeName?: string;
  image: string;
  isBestSeller?: boolean;
  prepTimeMinutes: number;
}

export interface CartItem {
  id: string; // unique cart item id
  itemType: 'coffee' | 'food';
  itemId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  customization?: {
    milk?: 'Standard Milk' | 'Oat Milk (+₹50)' | 'Almond Milk (+₹50)' | 'No Milk';
    sweetness?: 'Unsweetened' | 'Less Sweet (50%)' | 'Standard' | 'Extra Sweet';
    temperature?: 'Hot' | 'Iced';
    extraShot?: boolean;
    specialNotes?: string;
  };
}

export interface ReservationDetails {
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  timeSlot: string;
  seatingPreference: 'Cozy Indoor Lounge' | 'Outdoor Terrace' | 'Work Corner (with Power)' | 'Barista Counter';
  occasion?: string;
  specialRequests?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'All' | 'Coffee' | 'Interior' | 'Outdoor' | 'Food' | 'Desserts' | 'Brewing';
  image: string;
  caption: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  review: string;
  favoriteItem: string;
  date: string;
}

export interface ReviewSubmission {
  name: string;
  role: string;
  rating: number;
  review: string;
  favoriteItem: string;
}
