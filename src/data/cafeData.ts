import { MenuItem, ReviewTheme, GalleryItem } from '../types';

import heroImg from '../assets/images/pattycom_hero_bg_1785767178003.jpg';
import bakerySpreadImg from '../assets/images/pattycom_bakery_spread_1785767191975.jpg';
import coffeeTeaImg from '../assets/images/pattycom_coffee_tea_1785767206630.jpg';
import cozyAmbianceImg from '../assets/images/pattycom_cozy_ambiance_1785767222902.jpg';
import savoryPaniniImg from '../assets/images/pattycom_savory_panini_1785767356567.jpg';

export const CAFE_INFO = {
  name: 'Pattycom Cafe & Bakery',
  tagline: 'Authentic Turkish Coffee, Handcrafted Bakery & Cozy Fireside Ambiance',
  address: '2737 Keele St Unit: 31, North York, ON M3M 0A2, Canada',
  phone: '+1 (416) 630-3331',
  email: 'info@pattycomcafe.com',
  rating: 4.9,
  reviewCount: 637,
  hours: 'Monday – Sunday: 10:00 AM – 11:00 PM',
  googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2882.593259837012!2d-79.48281!3d43.72023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b33948bf813b5%3A0xb3631fcaef23d1cb!2s2737%20Keele%20St%20Unit%2031%2C%20North%20York%20ON%20M3M%200A2%2C%20Canada!5e0!3m2!1sen!2sca!4v1700000000000',
  googleMapsLink: 'https://maps.google.com/?q=2737+Keele+St+Unit+31+North+York+ON+M3M+0A2',
  amenities: [
    'Indoor Fireplace Lounge',
    'Authentic Copper Cezve Coffee',
    'Fresh Daily Cold Baklava',
    'Toasted Paninis & Sandwiches',
    'Vegetarian & Organic Options',
    'Free High-Speed Wi-Fi',
    'Dine-In & Takeout Available',
    'Free On-Site Parking'
  ]
};

export const HERO_IMAGES = {
  heroBg: heroImg,
  bakerySpread: bakerySpreadImg,
  coffeeTea: coffeeTeaImg,
  cozyAmbiance: cozyAmbianceImg,
  savoryPanini: savoryPaniniImg
};

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE & BEVERAGES
  {
    id: 'm1',
    name: 'Authentic Turkish Coffee',
    category: 'coffee_tea',
    categoryLabel: 'Coffee & Tea',
    description: 'Traditional finely ground coffee slow-brewed over warm sand in a copper cezve, served rich with dense foam.',
    price: '$4.99',
    popular: true,
    tags: ['Signature', 'Traditional', 'Authentic'],
    image: coffeeTeaImg
  },
  {
    id: 'm2',
    name: 'Rustic Turkish Tea (Çay)',
    category: 'coffee_tea',
    categoryLabel: 'Coffee & Tea',
    description: 'Authentic black tea brewed in a traditional double teapot, served in a tulip glass for a vibrant, smooth aroma.',
    price: '$3.50',
    popular: true,
    tags: ['Traditional', 'Hot Tea'],
    image: coffeeTeaImg
  },
  {
    id: 'm3',
    name: 'Artisanal Cappuccino',
    category: 'coffee_tea',
    categoryLabel: 'Coffee & Tea',
    description: 'Double shot of rich espresso topped with silky microfoam and a light dusting of cocoa or cinnamon.',
    price: '$5.25',
    tags: ['Espresso', 'Creamy'],
    image: coffeeTeaImg
  },
  {
    id: 'm4',
    name: 'Classic Espresso & Latte',
    category: 'coffee_tea',
    categoryLabel: 'Coffee & Tea',
    description: 'Freshly roasted arabica espresso shots paired with steam-velveted whole or oat milk.',
    price: '$4.75',
    tags: ['Espresso Bar', 'Hot & Iced'],
    image: coffeeTeaImg
  },

  // HANDCRAFTED DESSERTS & BAKERY
  {
    id: 'm5',
    name: 'Signature Cold Baklava (Soğuk Baklava)',
    category: 'desserts',
    categoryLabel: 'Handcrafted Bakery',
    description: 'Paper-thin phyllo layers packed with vibrant Antep pistachios, steeped in chilled milk syrup and finished with fine cocoa powder.',
    price: '$7.99',
    popular: true,
    tags: ['Best Seller', 'Pistachio', 'Authentic'],
    image: bakerySpreadImg
  },
  {
    id: 'm6',
    name: 'Three Leches Cake (Tres Leches)',
    category: 'desserts',
    categoryLabel: 'Handcrafted Bakery',
    description: 'Ultra-moist sponge soaked in three milks, crowned with light chantilly cream and caramel drizzle.',
    price: '$7.50',
    popular: true,
    tags: ['Customer Favorite', 'Creamy'],
    image: bakerySpreadImg
  },
  {
    id: 'm7',
    name: 'Artisanal Macarons Collection',
    category: 'desserts',
    categoryLabel: 'Handcrafted Bakery',
    description: 'Crisp almond shells filled with rich chocolate ganache, pistachio cream, and delicate fruit curds.',
    price: '$3.25',
    tags: ['Gluten-Friendly', 'Delicate'],
    image: bakerySpreadImg
  },
  {
    id: 'm8',
    name: 'New York Style Cheesecake',
    category: 'desserts',
    categoryLabel: 'Handcrafted Bakery',
    description: 'Dense, velvety baked cheesecake over a buttery graham crust with berry compote topping.',
    price: '$7.25',
    tags: ['Classic', 'Rich'],
    image: bakerySpreadImg
  },
  {
    id: 'm9',
    name: 'Chocolate Truffle Cake Slice',
    category: 'desserts',
    categoryLabel: 'Handcrafted Bakery',
    description: 'Decadent dark chocolate sponge layered with smooth chocolate ganache fudge.',
    price: '$7.50',
    tags: ['Decadent', 'Chocolate'],
    image: bakerySpreadImg
  },
  {
    id: 'm10',
    name: 'Chocolate Boston Cream Donut',
    category: 'desserts',
    categoryLabel: 'Handcrafted Bakery',
    description: 'Soft yeast donut packed with rich vanilla bean custard and glazed in dark chocolate.',
    price: '$3.99',
    tags: ['Fresh Daily'],
    image: bakerySpreadImg
  },
  {
    id: 'm11',
    name: 'Fudge & Tiger Brownie Slice',
    category: 'desserts',
    categoryLabel: 'Handcrafted Bakery',
    description: 'Fudgy chocolate brownie swirled with peanut butter caramel and chocolate chunk morsels.',
    price: '$4.50',
    tags: ['Fudgy'],
    image: bakerySpreadImg
  },
  {
    id: 'm12',
    name: 'Traditional Oven Rice Pudding (Sütlaç)',
    category: 'desserts',
    categoryLabel: 'Handcrafted Bakery',
    description: 'Slow-baked creamy rice pudding with a golden caramelized top crust, served chilled.',
    price: '$5.99',
    tags: ['Traditional', 'Comfort Food'],
    image: bakerySpreadImg
  },

  // SAVORY & LUNCH
  {
    id: 'm13',
    name: 'Toasted Sudjuk & Cheese Panini',
    category: 'savory',
    categoryLabel: 'Savory & Lunch',
    description: 'Spiced Turkish beef sausage (Sudjuk) and melted mozzarella pressed to golden perfection on rustic bread.',
    price: '$11.99',
    popular: true,
    tags: ['Signature Lunch', 'Hot Pressed'],
    image: savoryPaniniImg
  },
  {
    id: 'm14',
    name: 'Roast Beef & Melted Cheese Panini',
    category: 'savory',
    categoryLabel: 'Savory & Lunch',
    description: 'Thinly sliced seasoned roast beef, provolone cheese, and house mayo relish on toasted artisan ciabatta.',
    price: '$12.50',
    tags: ['Hearty', 'Toasted'],
    image: savoryPaniniImg
  },
  {
    id: 'm15',
    name: 'Triple Cheese Quesadilla',
    category: 'savory',
    categoryLabel: 'Savory & Lunch',
    description: 'Crispy grilled tortilla stuffed with a blend of melted cheddar, mozzarella, and feta cheese.',
    price: '$10.99',
    dietary: ['Vegetarian'],
    tags: ['Vegetarian', 'Cheesy'],
    image: savoryPaniniImg
  },
  {
    id: 'm16',
    name: 'Tuna Mayo Melt Sandwich',
    category: 'savory',
    categoryLabel: 'Savory & Lunch',
    description: 'Savory albacore tuna salad with melted cheddar cheese on warm toasted sourdough bread.',
    price: '$11.25',
    tags: ['Sandwich', 'Seafood'],
    image: savoryPaniniImg
  }
];

export const RECURRING_REVIEW_THEMES: ReviewTheme[] = [
  {
    id: 'r1',
    title: 'Unrivaled Cold Baklava & Handcrafted Sweets',
    rating: 5,
    badge: 'Dessert Highlight',
    category: 'bakery',
    summary: 'Patrons consistently acclaim the Cold Baklava as a standout dessert experience in North York, praising its delicate texture, rich pistachio crunch, and perfectly balanced sweetness.',
    highlights: ['Milk-soaked light phyllo', 'Antep Pistachio filling', 'Three Leches Cake perfection']
  },
  {
    id: 'r2',
    title: 'Cozy Fireside Ambiance & Warm Decor',
    rating: 5,
    badge: 'Ambiance Praise',
    category: 'ambiance',
    summary: 'Visitors frequently note the comforting, relaxed atmosphere centered around the indoor fireplace, ideal for studying, casual catch-ups, or evening tea.',
    highlights: ['Indoor glowing fireplace', 'Warm seating corners', 'Relaxing background ambiance']
  },
  {
    id: 'r3',
    title: 'Authentic Turkish Coffee & Tea Experience',
    rating: 5,
    badge: 'Beverage Excellence',
    category: 'coffee',
    summary: 'Coffee enthusiasts praise the traditional copper cezve brewing technique and aromatic Turkish tea served in authentic glass tea cups.',
    highlights: ['Rich coffee foam', 'Traditional tulip tea glasses', 'Authentic copper cezve brewing']
  },
  {
    id: 'r4',
    title: 'Toasted Savory Paninis & Hearty Options',
    rating: 5,
    badge: 'Savory Choice',
    category: 'service',
    summary: 'Guests highlight the Sudjuk Panini and Triple Cheese Quesadilla as savory lunch favorites cooked fresh and crisp to order.',
    highlights: ['Flavorful Sudjuk sausage', 'Crispy toasted paninis', 'Fresh quality ingredients']
  },
  {
    id: 'r5',
    title: 'Immaculate Cleanliness & Attentive Service',
    rating: 5,
    badge: 'Service & Hygiene',
    category: 'service',
    summary: 'Reviews regularly compliment the welcoming hospitality, pristine dining environment, and prompt service from the friendly staff.',
    highlights: ['Spotless cafe interior', 'Welcoming host & baristas', 'Prompt attention']
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Cozy Fireside Lounge',
    category: 'ambiance',
    image: cozyAmbianceImg,
    caption: 'Comfortable seating area around our warm indoor fireplace, designed for relaxing chats and focused work.'
  },
  {
    id: 'g2',
    title: 'Traditional Turkish Coffee & Çay',
    category: 'coffee',
    image: coffeeTeaImg,
    caption: 'Copper cezve brewed Turkish coffee and hot rustic tea served in crystal tulip cups.'
  },
  {
    id: 'g3',
    title: 'Artisanal Dessert Showcase',
    category: 'desserts',
    image: bakerySpreadImg,
    caption: 'Freshly baked Cold Baklava with pistachio, Three Leches cake, and macarons.'
  },
  {
    id: 'g4',
    title: 'Freshly Toasted Sudjuk Panini',
    category: 'savory',
    image: savoryPaniniImg,
    caption: 'Hot pressed artisan bread filled with savory Sudjuk and melted cheese.'
  },
  {
    id: 'g5',
    title: 'Luxurious Cafe Dining Space',
    category: 'ambiance',
    image: heroImg,
    caption: 'Warm earthy brown tones, marble countertops, and soothing ambient lighting.'
  }
];

export const WHY_CHOOSE_US_POINTS = [
  {
    title: 'Authentic Turkish Tradition',
    description: 'Experience genuine copper cezve coffee brewing and traditional tea served in customary tulip glasses.',
    iconName: 'Coffee'
  },
  {
    title: 'Fresh Daily Bakery',
    description: 'Our signature Cold Baklava, Three Leches, and pastries are prepared daily with authentic ingredients.',
    iconName: 'Sparkles'
  },
  {
    title: 'Fireside Warmth',
    description: 'Enjoy a serene, ambient atmosphere complete with a cozy indoor fireplace lounge.',
    iconName: 'Flame'
  },
  {
    title: 'Gourmet Savory Options',
    description: 'From toasted Sudjuk paninis to tuna melts, our lunch offerings are pressed fresh to order.',
    iconName: 'Utensils'
  },
  {
    title: 'Rated 4.9 Stars',
    description: 'Consistently praised across 600+ public reviews for hygiene, service, and high culinary standards.',
    iconName: 'Star'
  }
];
