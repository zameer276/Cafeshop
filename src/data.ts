import { MenuItem, Review, SpecialOffer, FAQItem } from './types';

export const BUSINESS_INFO = {
  name: 'Brew Heaven Cafe Handwara',
  address: 'Banday Mohalla, Handwara, Jammu and Kashmir 193221',
  phone: '+91 99068 22212',
  whatsappNumber: '919906822212', // clean number for wa.me link
  hours: {
    weekdays: '10:00 AM - 10:00 PM',
    sunday: '12:00 PM - 10:00 PM',
  },
  locationCoords: {
    lat: 34.3989,
    lng: 74.2797
  },
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    whatsapp: 'https://wa.me/919906822212'
  }
};

export const MENU_ITEMS: MenuItem[] = [
  // --- COFFEE CATEGORY ---
  {
    id: 'c1',
    name: 'Brew Heaven Special Cappuccino',
    price: 120,
    description: 'Double espresso shot with velvety steamed milk and a rich layer of creamy foam, dusted with fine chocolate powder.',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: 'c2',
    name: 'Spanish Cafe Latte',
    price: 130,
    description: 'Espresso combined with sweetened condensed milk and silky-smooth textured milk, complete with professional latte art.',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c3',
    name: 'Irish Roasted Caramel Macchiato',
    price: 140,
    description: 'Fresh espresso marked with sweet caramel drizzle, layered over buttery vanilla syrup and freshly steamed milk.',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c4',
    name: 'Rich Dark Hazelnut Mocha',
    price: 155,
    description: 'Full-bodied espresso merged with natural Hazelnut syrup, organic cocoa powder, and rich microfoam.',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=600&q=80'
  },

  // --- TEA CATEGORY ---
  {
    id: 't1',
    name: 'Saffron Almond Kehwa',
    price: 70,
    description: 'Traditional Kashmiri green tea slowly simmered with pure saffron strands, green cardamom, cinnamon, and crunchy crushed almonds.',
    category: 'Tea',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: 't2',
    name: 'Claypot Masala Chai',
    price: 60,
    description: 'Strong Assam black tea brewed directly with fresh crushed ginger pods, loose cardamom keys, black pepper, and fresh milk.',
    category: 'Tea',
    image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=600&q=80'
  },

  // --- BURGERS CATEGORY ---
  {
    id: 'b1',
    name: 'Crispy Heaven Spicy Chicken Burger',
    price: 160,
    description: 'Golden-fried breaded crispy chicken breast glazed with spicy peri-peri sauce, layers of cheddar cheese, and rich ranch spread.',
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: 'b2',
    name: 'Double Gourmet Veggie Cheese Melt',
    price: 130,
    description: 'House-made garden vegetable protein patty, layered with double slices of molten yellow cheddar, gherkins, onions, and garlic-herb sauce.',
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80'
  },

  // --- PIZZA CATEGORY ---
  {
    id: 'p1',
    name: 'Brew Special Paneer Tikka Pizza',
    price: 260,
    description: 'Fresh hand-tossed artisan dough topped with spice-marinated butter paneer tikka chunks, capsicum, red onions, and loads of Mozzarella cheese.',
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: 'p2',
    name: 'Smoky Barbecue Chicken Pizza',
    price: 280,
    description: 'Tender pulled chicken thigh glazed in sweet hickory barbecue sauce, caramelized red onions, sweet corn kernels, and loaded mozzarella.',
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80'
  },

  // --- SANDWICHES CATEGORY ---
  {
    id: 's1',
    name: 'Ultimate Roasted Club Sandwich',
    price: 140,
    description: 'Sourdough bread loaded with layers of grilled egg omelette, marinated chicken stripes, cheese, crispy cucumbers, and sweet mustard spread.',
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 's2',
    name: 'Creamy Toasted Sweet Corn & Cheese',
    price: 110,
    description: 'Golden-toasted panini dripping with garlic-infused sweet corn mixtures and overflowing premium heavy Mozzarella cheese.',
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?auto=format&fit=crop&w=600&q=80'
  },

  // --- MOMOS CATEGORY ---
  {
    id: 'm1',
    name: 'Steamed Himalayan Mountain Momos',
    price: 90,
    description: 'Authentic thin-wrapper delicious vegetable dumplings filled with minced fresh herbs, served alongside roasting red garlic chutney.',
    category: 'Momos',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'm2',
    name: 'Crunchy Golden Fried Chicken Momos',
    price: 130,
    description: 'Crumb-coated fried dumplings with a juicy spiced chicken tender center, served with smoky chipotle mayo and handworked chilli oil.',
    category: 'Momos',
    image: 'https://images.unsplash.com/photo-1625220194771-7ebded050686?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: 'm3',
    name: 'Wok-Tossed Schezwan Chilli Momos',
    price: 120,
    description: 'Pan-seared vegetable dumplings tossed in sizzling spicy stir-fried Schezwan red pepper oils, green scallions, and roasted garlic.',
    category: 'Momos',
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80'
  },

  // --- SHAKES CATEGORY ---
  {
    id: 'sk1',
    name: 'Nutella Cream Oreo Shake',
    price: 160,
    description: 'Premium creamy whole milk blended with massive scoops of Nutella hazelnut cocoa, crushed Oreo chunks, and fresh vanilla ice cream.',
    category: 'Shakes',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: 'sk2',
    name: 'Crispy KitKat Caramel Crunch Shake',
    price: 150,
    description: 'Thick creamy blended shake packed with crushed KitKat fingers, golden butterscotch beads, topped with rich caramel drizzle.',
    category: 'Shakes',
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=600&q=80'
  },

  // --- DESSERTS CATEGORY ---
  {
    id: 'd1',
    name: 'Sizzling Hot Fudge Lava Brownie',
    price: 180,
    description: 'Freshly baked warm dark chocolate fudge brownie resting on a sizzling hot iron skillet, loaded with heavy warm ganache and premium cold vanilla scoop.',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=600&q=80',
    isPopular: true
  },
  {
    id: 'd2',
    name: 'Kashmiri Saffron Delight Cake',
    price: 120,
    description: 'Decadent baked sponge layers soaked deeply in saffron-sweetened three milk cream, decorated with slivered raw pistachios and almonds.',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80'
  }
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'o1',
    title: 'Happy Hour Deluxe Combo',
    badge: 'Popular Deal',
    description: 'Get any Pizza + any Premium Thick Shake of your choice for just ₹349! Fuel up your college hangout.',
    code: 'HAPPYHOUR349',
    discountValue: 'Save ₹91',
    expiry: '10:00 PM Tonight',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'o2',
    title: 'Exclusive Student Discount',
    badge: 'Student Offer',
    description: 'Flash your high school or college identity card to avail flat 15% discount on all non-combo coffee brews and classic burgers.',
    code: 'STUDENT15',
    discountValue: 'Flat 15% OFF',
    expiry: 'Active Daily',
    image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'o3',
    title: 'Sunday Crunch Combo Feast',
    badge: 'Weekend Special',
    description: 'Order any 2 Premium Crispy Burgers and receive a complimentary plate of Steamed Veg Himalayan Momos absolutely FREE!',
    code: 'SUNDAYFREEFEED',
    discountValue: 'Free Momos App',
    expiry: 'Every Sunday',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Zahoor Ahmad',
    rating: 5,
    text: 'Hands down the best cafe in Handwara! The Saffron Almond Kehwa is purely magical, pairs perfectly with their Crispy Chicken Burger. The ambience is incredibly cozy, perfect for working or chatting.',
    date: '3 days ago',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'r2',
    name: 'Sobia Malik',
    rating: 5,
    text: 'A absolute gem for student hangouts. Highly recommend their Nutella Thick Shake and Schezwan Momos. Their rates are extremely reasonable and the service is always energetic and polite!',
    date: '1 week ago',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'r3',
    name: 'Adnan Banday',
    rating: 5,
    text: 'Beautiful modern interiors and amazing food texture! It is hard to find high quality artisan coffees and woodfire-style thin crust pizzas around north Kashmir, but Brew Heaven does complete justice. 10/10.',
    date: '2 weeks ago',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Where exactly is Brew Heaven Cafe located?',
    answer: 'We are beautifully situated in Banday Mohalla, Handwara, Jammu and Kashmir 193221. It is a highly central and convenient location, making us a great hangout spot for locals, travelers, students, and families.'
  },
  {
    question: 'How do I place an order online via WhatsApp?',
    answer: 'Placing an order is extremely simple! You can use our interactive Menu on this website to build your plate, click the unified Order button, customizable your detail form, and click "Submit Handwara Order to WhatsApp". This will instantly draft a beautifully structured invoice list and open it directly in WhatsApp with one-tap!'
  },
  {
    question: 'Is parking available near the café?',
    answer: 'Yes, we have free visitor parking spaces available directly in front of and in close proximity to the cafe building for both motorcycles and cars.'
  },
  {
    question: 'Do you offer reservations for small events or parties?',
    answer: 'Absolutely! We love hosting birthday parties, anniversary get-togethers, family reunions, and study sessions. Please contact us directly on WhatsApp or call +91 99068 22212 at least 24 hours prior to confirm seating.'
  },
  {
    question: 'Are there any active discount offers for students?',
    answer: 'Yes! We support the education community with an active student promotion. Present any active Student ID card to our billing server to claim flat 15% OFF across all signature menu items and milkshakes.'
  }
];
