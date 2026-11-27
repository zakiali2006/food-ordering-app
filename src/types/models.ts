export type CategoryType = 'Foods' | 'Drinks' | 'Snacks' | 'Sauces';

export interface MenuItem {
  id: string;
  restaurantId: string;
  restaurantName: string;
  name: string;
  description: string;
  category: CategoryType;
  price: number;
  isVeg: boolean;
  rating: number;
  ratingCount: number;
  image: string;
  deliveryInfo: string;
  returnPolicy: string;
  ingredients?: string[];
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string[];
  rating: number;
  deliveryTimeMins: number;
  costForTwo: number;
  image: string;
  address: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export type DeliveryMethod = 'Door delivery' | 'Pick up';
export type PaymentMethodType = 'Card' | 'Bank account' | 'Paypal';

export interface DeliveryAddress {
  fullName: string;
  addressLine: string;
  phoneNumber: string;
}

export interface OrderRecord {
  orderId: string;
  restaurantName: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  totalAmount: number;
  placedAt: string;
  status: 'Confirmed' | 'Preparing' | 'On the way' | 'Delivered';
  deliveryAddress: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethodType;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  avatarUrl?: string;
}
