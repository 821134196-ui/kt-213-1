import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { StyleConfig, Fabric, MeasurementMethod, ShippingAddress, StyleType } from '../../shared/types';

interface OrderItem {
  id: string;
  styleType: StyleType;
  styleName: string;
  styleImage: string;
  styleConfig: StyleConfig;
  fabric: Fabric | null;
  selectedColor: string | null;
  basePrice: number;
  fabricPrice: number;
  quantity: number;
}

interface OrderState {
  currentItem: OrderItem | null;
  cartItems: OrderItem[];
  measurementMethod: MeasurementMethod | null;
  shippingAddress: ShippingAddress | null;
  setCurrentItem: (item: OrderItem | null) => void;
  updateStyleConfig: (key: keyof StyleConfig, value: string) => void;
  setFabric: (fabric: Fabric, color: string) => void;
  addToCart: () => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  setMeasurementMethod: (method: MeasurementMethod) => void;
  setShippingAddress: (address: ShippingAddress) => void;
  resetOrder: () => void;
  getTotalPrice: () => number;
}

const defaultStyleConfig: StyleConfig = {
  collarType: '',
  sleeveType: '',
  placketType: '',
  pocketType: '',
  buttonType: '',
};

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      currentItem: null,
      cartItems: [],
      measurementMethod: null,
      shippingAddress: null,

      setCurrentItem: (item) => set({ currentItem: item }),

      updateStyleConfig: (key, value) => {
        set((state) => {
          if (!state.currentItem) return state;
          return {
            currentItem: {
              ...state.currentItem,
              styleConfig: {
                ...state.currentItem.styleConfig,
                [key]: value,
              },
            },
          };
        });
      },

      setFabric: (fabric, color) => {
        set((state) => {
          if (!state.currentItem) return state;
          const fabricPrice = fabric.pricePerMeter * 2.5;
          return {
            currentItem: {
              ...state.currentItem,
              fabric,
              selectedColor: color,
              fabricPrice,
            },
          };
        });
      },

      addToCart: () => {
        set((state) => {
          if (!state.currentItem) return state;
          const newItem = {
            ...state.currentItem,
            id: `item-${Date.now()}`,
          };
          return {
            cartItems: [...state.cartItems, newItem],
            currentItem: null,
          };
        });
      },

      removeFromCart: (id) => {
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== id),
        }));
      },

      clearCart: () => set({ cartItems: [] }),

      setMeasurementMethod: (method) => set({ measurementMethod: method }),

      setShippingAddress: (address) => set({ shippingAddress: address }),

      resetOrder: () =>
        set({
          currentItem: null,
          cartItems: [],
          measurementMethod: null,
          shippingAddress: null,
        }),

      getTotalPrice: () => {
        const state = get();
        return state.cartItems.reduce((total, item) => {
          return total + (item.basePrice + item.fabricPrice) * item.quantity;
        }, 0);
      },
    }),
    {
      name: 'order-storage',
      partialize: (state) => ({
        cartItems: state.cartItems,
        measurementMethod: state.measurementMethod,
        shippingAddress: state.shippingAddress,
      }),
    }
  )
);

export default useOrderStore;
export { defaultStyleConfig };
export type { OrderItem };
