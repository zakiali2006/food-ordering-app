import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  CartItem,
  DeliveryAddress,
  DeliveryMethod,
  MenuItem,
  OrderRecord,
  PaymentMethodType,
} from '../types/models';

// Pure helper function to compute totals outside reactive snapshot selector
export function calculateTotals(
  cart: CartItem[],
  deliveryMethod: DeliveryMethod,
  tierFee?: number
) {
  let itemCount = 0;
  let subtotal = 0;

  for (const c of cart) {
    itemCount += c.quantity;
    subtotal += c.item.price * c.quantity;
  }

  let deliveryFee = 0;
  if (cart.length > 0 && deliveryMethod === 'Door delivery') {
    deliveryFee = tierFee !== undefined ? tierFee : 1200;
  }

  const tax = cart.length > 0 ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal + deliveryFee + tax;

  return { subtotal, deliveryFee, tax, total, itemCount };
}

interface OrderStoreType {
  activeRestaurantId: string | null;
  activeRestaurantName: string | null;
  cart: CartItem[];
  orders: OrderRecord[];
  favorites: string[];
  deliveryAddress: DeliveryAddress;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethodType;

  // cart actions
  addItem: (item: MenuItem, restaurantName?: string) => void;
  decrementItem: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;

  // favorite actions
  toggleFavorite: (itemId: string) => void;

  // checkout actions
  setDeliveryAddress: (address: Partial<DeliveryAddress>) => void;
  setDeliveryMethod: (method: DeliveryMethod) => void;
  setPaymentMethod: (method: PaymentMethodType) => void;

  placeOrder: (tierFee?: number) => OrderRecord | null;
}

const defaultAddress: DeliveryAddress = {
  fullName: 'Marvis Kparobo',
  addressLine: 'Km 5 refinery road oppsite republic road, effurun, delta state',
  phoneNumber: '+234 9011039271',
};

export const useOrderStore = create<OrderStoreType>()(
  persist(
    (set, get) => ({
      activeRestaurantId: null,
      activeRestaurantName: null,
      cart: [],
      orders: [],
      favorites: ['food-1', 'food-3'],
      deliveryAddress: defaultAddress,
      deliveryMethod: 'Door delivery',
      paymentMethod: 'Card',

      addItem: (item, restaurantName) => {
        const currentCart = get().cart;
        const currentRestId = get().activeRestaurantId;

        let itemsList = currentCart;
        if (currentRestId && currentRestId !== item.restaurantId) {
          itemsList = [];
        }

        const foundIndex = itemsList.findIndex((c) => c.item.id === item.id);
        let updatedList: CartItem[] = [];

        if (foundIndex > -1) {
          updatedList = itemsList.map((c, index) => {
            if (index === foundIndex) {
              return { ...c, quantity: c.quantity + 1 };
            }
            return c;
          });
        } else {
          updatedList = [...itemsList, { item, quantity: 1 }];
        }

        set({
          activeRestaurantId: item.restaurantId,
          activeRestaurantName: restaurantName || item.restaurantName || 'Bella Olonje Gourmet',
          cart: updatedList,
        });
      },

      decrementItem: (itemId) => {
        const currentCart = get().cart;
        const updatedList: CartItem[] = [];

        currentCart.forEach((entry) => {
          if (entry.item.id === itemId) {
            if (entry.quantity > 1) {
              updatedList.push({ ...entry, quantity: entry.quantity - 1 });
            }
          } else {
            updatedList.push(entry);
          }
        });

        set({
          cart: updatedList,
          activeRestaurantId: updatedList.length === 0 ? null : get().activeRestaurantId,
          activeRestaurantName: updatedList.length === 0 ? null : get().activeRestaurantName,
        });
      },

      removeItem: (itemId) => {
        const filtered = get().cart.filter((c) => c.item.id !== itemId);
        set({
          cart: filtered,
          activeRestaurantId: filtered.length === 0 ? null : get().activeRestaurantId,
          activeRestaurantName: filtered.length === 0 ? null : get().activeRestaurantName,
        });
      },

      clearCart: () => {
        set({
          cart: [],
          activeRestaurantId: null,
          activeRestaurantName: null,
        });
      },

      toggleFavorite: (itemId) => {
        const currentFavs = get().favorites;
        if (currentFavs.includes(itemId)) {
          set({ favorites: currentFavs.filter((id) => id !== itemId) });
        } else {
          set({ favorites: [...currentFavs, itemId] });
        }
      },

      setDeliveryAddress: (address) => {
        set({
          deliveryAddress: { ...get().deliveryAddress, ...address },
        });
      },

      setDeliveryMethod: (method) => {
        set({ deliveryMethod: method });
      },

      setPaymentMethod: (method) => {
        set({ paymentMethod: method });
      },

      placeOrder: (tierFee) => {
        const cart = get().cart;
        if (cart.length === 0) return null;

        const { subtotal, deliveryFee, tax, total } = calculateTotals(
          cart,
          get().deliveryMethod,
          tierFee
        );
        const randomNum = Math.floor(100000 + Math.random() * 900000);

        const newOrder: OrderRecord = {
          orderId: `ORD-${randomNum}`,
          restaurantName: get().activeRestaurantName || 'Bella Olonje Gourmet',
          items: [...cart],
          subtotal,
          deliveryFee,
          tax,
          totalAmount: total,
          placedAt: new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          }),
          status: 'Confirmed',
          deliveryAddress: `${get().deliveryAddress.fullName}, ${get().deliveryAddress.addressLine}`,
          deliveryMethod: get().deliveryMethod,
          paymentMethod: get().paymentMethod,
        };

        set({
          orders: [newOrder, ...get().orders],
          cart: [],
          activeRestaurantId: null,
          activeRestaurantName: null,
        });

        return newOrder;
      },
    }),
    {
      name: 'food-ordering-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
