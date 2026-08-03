import { CoffeeItem, FoodItem, GalleryItem, Testimonial } from '../types';

export const CAFE_INFO = {
  name: 'Ministry Of Coffee Affairs',
  shortName: 'MOCA',
  tagline: 'Every Great Conversation Begins With Coffee',
  subheading: 'Handcrafted coffee, continental culinary delights, serene Scandinavian interiors, and a late-night workspace you will never want to leave.',
  address: 'Platinum Heights, 100 Feet Road, SBH Officers Colony, Mega Hills, Madhapur, Hyderabad, Telangana 500081',
  googleMapsUrl: 'https://maps.google.com/?q=Ministry+Of+Coffee+Affairs+Madhapur+Hyderabad',
  phone: '+91 98765 43210',
  secondaryPhone: '+91 40 2345 6789',
  email: 'hello@moca.coffee',
  openingHours: [
    { days: 'Monday – Sunday', hours: '6:00 AM – 3:00 AM (Late Night)' }
  ],
  rating: 4.8,
  reviewCount: 680,
  features: [
    'Artisanal Specialty Coffee',
    'Open Till 3 AM Daily',
    'High-Speed 500Mbps Wi-Fi',
    'Ergonomic Workstations with Power Outlets',
    'Alfresco Outdoor Terrace',
    'Curated Board Games Library',
    'Drive-Through & Local Express Delivery'
  ]
};

export const COFFEE_MENU: CoffeeItem[] = [
  {
    id: 'c1',
    name: 'Flat White',
    tagline: 'Silk-smooth microfoam poured over double Ristretto',
    description: 'Our benchmark drink. Velvety steamed whole milk gently poured over a double shot of dark-roasted Chikmagalur single-origin arabica ristretto.',
    price: 240,
    category: 'Hot Brews',
    intensity: 4,
    roast: 'Medium-Dark',
    origin: 'Chikmagalur, Karnataka',
    flavorNotes: ['Dark Chocolate', 'Toasted Hazelnut', 'Caramel Finish'],
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=80&w=1000',
    isBestSeller: true
  },
  {
    id: 'c2',
    name: 'Salted Caramel Coffee',
    tagline: 'Signature sweet-salty indulgence with espresso',
    description: 'House-made slow-cooked salted butter caramel, balanced with our bold espresso roast, creamy milk, and topped with a pinch of pink Himalayan sea salt.',
    price: 280,
    category: 'Signature Specialties',
    intensity: 3,
    roast: 'Medium',
    origin: 'Coorg Estate Blend',
    flavorNotes: ['Butterscotch', 'Pink Himalayan Salt', 'Vanilla Bean'],
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&q=80&w=1000',
    isBestSeller: true
  },
  {
    id: 'c3',
    name: 'Rose Cold Brew',
    tagline: '24-hour steeped cold brew infused with organic damask rose',
    description: 'Slow-extracted over 24 hours in cold crystal water, infused with subtle damask rose extract and served over spherical clear ice.',
    price: 260,
    category: 'Cold Brews',
    intensity: 4,
    roast: 'Medium-Dark',
    origin: 'Yirgacheffe & Nilgiri Blend',
    flavorNotes: ['Damask Rose', 'Citrus Zest', 'Black Cherry'],
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=1000',
    isNew: true
  },
  {
    id: 'c4',
    name: 'Classic Cappuccino',
    tagline: 'The timeless standard with golden cinnamon dusting',
    description: 'Equal thirds of intense espresso, rich steamed milk, and dense creamy foam, crowned with freshly grated cinnamon or cocoa.',
    price: 220,
    category: 'Hot Brews',
    intensity: 3,
    roast: 'Medium',
    origin: 'Coorg Single Origin',
    flavorNotes: ['Cocoa Powder', 'Roasted Almond', 'Brown Sugar'],
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'c5',
    name: 'MOCA Iced Cold Coffee',
    tagline: 'Rich, thick, and velvety cold coffee blend',
    description: 'Double espresso blended with organic vanilla ice cream, chilled whole milk, and a drizzle of Belgian chocolate sauce.',
    price: 260,
    category: 'Cold Brews',
    intensity: 3,
    roast: 'Dark',
    origin: 'MOCA Signature Dark Roast',
    flavorNotes: ['Belgian Fudge', 'Malt', 'Creamy Vanilla'],
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=1000',
    isBestSeller: true
  },
  {
    id: 'c6',
    name: 'Spanish Latte',
    tagline: 'Sweetened condensed milk meets robust espresso',
    description: 'A comforting blend of rich espresso, textured steamed milk, and a delicate swirl of caramelized condensed milk.',
    price: 270,
    category: 'Signature Specialties',
    intensity: 3,
    roast: 'Medium-Dark',
    origin: 'Waynad Robusta-Arabica Blend',
    flavorNotes: ['Dulce de Leche', 'Roasted Pecan', 'Sweet Cream'],
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'c7',
    name: 'Single Origin Pour Over',
    tagline: 'Artisanal V60 pour over highlighting nuanced floral notes',
    description: 'Hand-poured using precise temperature water through a V60 cone, unlocking delicate acidity, fruity aroma, and a tea-like mouthfeel.',
    price: 290,
    category: 'Espresso Bar',
    intensity: 2,
    roast: 'Light',
    origin: 'Ethiopia Yirgacheffe G1',
    flavorNotes: ['Jasmine', 'Bergamot', 'Peach Nectar'],
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'c8',
    name: 'Double Ristretto Espresso',
    tagline: 'Pure, concentrated coffee extraction',
    description: 'Short shot of espresso brewed with the same amount of coffee but half the water for a smooth, sweet, and low-bitterness cup.',
    price: 180,
    category: 'Espresso Bar',
    intensity: 5,
    roast: 'Dark',
    origin: 'Chikmagalur Reserve',
    flavorNotes: ['Smoky Cocoa', 'Molasses', 'Walnut'],
    image: 'https://images.unsplash.com/photo-1610889556528-9a770e32642f?auto=format&fit=crop&q=80&w=1000'
  }
];

export const FOOD_MENU: FoodItem[] = [
  {
    id: 'f1',
    name: 'Chicken Alfredo Pasta',
    tagline: 'Creamy Parmesan fettuccine with garlic grilled chicken',
    description: 'Al dente fettuccine tossed in a rich butter, heavy cream, and aged Parmigiano-Reggiano sauce, garnished with pan-seared herb chicken and parsley.',
    price: 420,
    category: 'Pasta & Rice',
    dietary: 'Non-Veg',
    pairingCoffeeId: 'c1',
    pairingCoffeeName: 'Flat White',
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281270?auto=format&fit=crop&q=80&w=1000',
    isBestSeller: true,
    prepTimeMinutes: 20
  },
  {
    id: 'f2',
    name: 'Chicken Tikka Rice Bowl',
    tagline: 'Smoky grilled chicken tikka over fragrant saffron rice',
    description: 'Tandoor-marinated chicken tikka chunks resting on buttered basmati rice, served with mint chutney glaze, pickled onions, and garlic naan chips.',
    price: 390,
    category: 'Pasta & Rice',
    dietary: 'Non-Veg',
    pairingCoffeeId: 'c3',
    pairingCoffeeName: 'Rose Cold Brew',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000',
    isBestSeller: true,
    prepTimeMinutes: 18
  },
  {
    id: 'f3',
    name: 'Wood-Fired Truffle & Chicken Pepperoni Pizza',
    tagline: 'Artisanal sourdough crust with black truffle drizzle',
    description: 'Hand-stretched 48-hour fermented sourdough base, San Marzano tomato sauce, fior di latte mozzarella, chicken pepperoni, and black truffle oil.',
    price: 520,
    category: 'Pizzas & Burgers',
    dietary: 'Non-Veg',
    pairingCoffeeId: 'c8',
    pairingCoffeeName: 'Double Ristretto Espresso',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1000',
    isBestSeller: true,
    prepTimeMinutes: 22
  },
  {
    id: 'f4',
    name: 'MOCA Gourmet Smash Burger',
    tagline: 'Double tender patty with smoked cheddar & caramelized onions',
    description: 'Juicy smashed chicken patty or veg mushroom patty on toasted brioche buns, melted sharp cheddar, house burger sauce, and crisp lettuce.',
    price: 380,
    category: 'Pizzas & Burgers',
    dietary: 'Chef Special',
    pairingCoffeeId: 'c5',
    pairingCoffeeName: 'MOCA Iced Cold Coffee',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1000',
    prepTimeMinutes: 18
  },
  {
    id: 'f5',
    name: 'New York Baked Cheesecake',
    tagline: 'Velvety cream cheese with blueberry compote',
    description: 'Traditional heavy cream cheese baked on a buttery graham cracker crust, topped with fresh house-made wild blueberry reduction.',
    price: 290,
    category: 'Desserts',
    dietary: 'Veg',
    pairingCoffeeId: 'c2',
    pairingCoffeeName: 'Salted Caramel Coffee',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=1000',
    isBestSeller: true,
    prepTimeMinutes: 5
  },
  {
    id: 'f6',
    name: 'Creamy Basil Pesto Pasta',
    tagline: 'Pine nut & fresh basil pesto with cherry tomatoes',
    description: 'Penne pasta coated in a vibrant emerald basil pesto, toasted pine nuts, extra virgin olive oil, confit cherry tomatoes, and shaved parmesan.',
    price: 390,
    category: 'Pasta & Rice',
    dietary: 'Veg',
    pairingCoffeeId: 'c7',
    pairingCoffeeName: 'Single Origin Pour Over',
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&q=80&w=1000',
    prepTimeMinutes: 18
  },
  {
    id: 'f7',
    name: 'Artisanal Sourdough Avocado Toast',
    tagline: 'Hass avocado mash with microgreens & poached egg',
    description: 'Toasted organic sourdough topped with seasoned smashed Hass avocado, chili flakes, toasted pumpkin seeds, feta cheese, and optional soft poached egg.',
    price: 340,
    category: 'Sides & Bites',
    dietary: 'Veg',
    pairingCoffeeId: 'c1',
    pairingCoffeeName: 'Flat White',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=1000',
    prepTimeMinutes: 12
  },
  {
    id: 'f8',
    name: 'Warm Belgian Chocolate Lava Cake',
    tagline: 'Gooey dark chocolate center with vanilla gelato',
    description: 'Decadent 70% dark Belgian chocolate cake with a molten liquid center, served alongside a scoop of Madagascar vanilla bean gelato.',
    price: 310,
    category: 'Desserts',
    dietary: 'Veg',
    pairingCoffeeId: 'c8',
    pairingCoffeeName: 'Double Ristretto Espresso',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=1000',
    prepTimeMinutes: 12
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Precision Espresso Extraction',
    category: 'Brewing',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1000',
    caption: 'Every shot extracted at 9 bars of pressure with single-origin beans.'
  },
  {
    id: 'g2',
    title: 'Cozy Scandinavian Interior',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000',
    caption: 'Warm timber accents, plush seating, and ambient lighting designed for comfort.'
  },
  {
    id: 'g3',
    title: 'Artisanal Latte Art',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=1000',
    caption: 'Our baristas treat every cup as a canvas.'
  },
  {
    id: 'g4',
    title: 'Late Night Terrace Seating',
    category: 'Outdoor',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000',
    caption: 'Enjoy Madhapur nights under fairy lights and cool breeze open till 3 AM.'
  },
  {
    id: 'g5',
    title: 'Freshly Baked Cheesecake',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=1000',
    caption: 'House-made New York Cheesecake paired with wild blueberry compote.'
  },
  {
    id: 'g6',
    title: 'Dedicated Laptop Workstations',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000',
    caption: 'Individual power sockets, ergonomic chairs, and ultra-fast 500Mbps Wi-Fi.'
  },
  {
    id: 'g7',
    title: 'Signature Chicken Alfredo Pasta',
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281270?auto=format&fit=crop&q=80&w=1000',
    caption: 'Creamy Parmesan fettuccine cooked fresh to order.'
  },
  {
    id: 'g8',
    title: 'Pour Over Ritual',
    category: 'Brewing',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=1000',
    caption: 'Handcrafted V60 drip coffee highlighting delicate floral tasting notes.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Ananya Rao',
    role: 'Senior UI/UX Designer at Mindspace',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    review: 'The vibe at MOCA is unmatched in Madhapur. Cozy, photogenic, and perfect for long work sessions or late-night team catchups. Their Flat White is easily the best in Hyderabad!',
    favoriteItem: 'Flat White & Cheesecake',
    date: '2 weeks ago'
  },
  {
    id: 't2',
    name: 'Vikramaditya Sharma',
    role: 'Tech Startup Founder',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    review: 'Finding a high-end coffee shop open till 3 AM with stable high-speed Wi-Fi and power outlets at every desk was a game changer for our engineering sprints. And the Salted Caramel Coffee is pure bliss.',
    favoriteItem: 'Salted Caramel Coffee',
    date: '1 month ago'
  },
  {
    id: 't3',
    name: 'Priya Reddy',
    role: 'Food & Lifestyle Curator',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    review: 'Most cafés focus only on coffee and neglect the food, but MOCA excels at both! The Chicken Alfredo Pasta was rich and silky, and the outdoor terrace lighting during golden hour is dreamlike.',
    favoriteItem: 'Chicken Alfredo Pasta & Rose Cold Brew',
    date: '3 weeks ago'
  },
  {
    id: 't4',
    name: 'Karthik Varma',
    role: 'Product Manager at Hitech City',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    review: 'MOCA is our go-to spot for late-night coffee and board games. The staff is warm and attentive, and the espresso quality remains consistently superb.',
    favoriteItem: 'Wood-Fired Truffle Pizza & Cold Coffee',
    date: '1 week ago'
  }
];
