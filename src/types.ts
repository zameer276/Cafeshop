export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: MenuItemCategory;
  image: string;
  isPopular?: boolean;
}

export type MenuItemCategory =
  | 'Coffee'
  | 'Tea'
  | 'Burgers'
  | 'Pizza'
  | 'Sandwiches'
  | 'Momos'
  | 'Shakes'
  | 'Desserts';

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  photoUrl: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  badge: string;
  description: string;
  code: string;
  discountValue: string;
  expiry: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface LeadInfo {
  name: string;
  phone: string;
  email?: string;
  interestedInOffers: boolean;
}
