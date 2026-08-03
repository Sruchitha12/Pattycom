export interface MenuItem {
  id: string;
  name: string;
  category: 'coffee_tea' | 'desserts' | 'savory';
  categoryLabel: string;
  description: string;
  price: string;
  popular?: boolean;
  dietary?: string[];
  image: string;
  tags?: string[];
}

export interface ReviewTheme {
  id: string;
  title: string;
  rating: number;
  badge: string;
  summary: string;
  highlights: string[];
  category: 'coffee' | 'bakery' | 'ambiance' | 'service';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'ambiance' | 'coffee' | 'desserts' | 'savory';
  image: string;
  caption: string;
}

export interface OrderItem {
  item: MenuItem;
  quantity: number;
  notes?: string;
}

export interface ReservationFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
}
