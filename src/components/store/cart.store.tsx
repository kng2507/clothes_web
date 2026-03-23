// src/store/cart.store.ts

import { create } from "zustand";
import { persist } from "zustand/middleware";

// Định nghĩa interface cho một sản phẩm trong giỏ hàng
export interface CartItem {
  id: number | string;
  name: string;
  price: number;
  description?: string;
  stock_quantity?: number;
  quantity: number;
}

interface CartStore {
  cartItems: CartItem[];

  // Trạng thái mở/đóng drawer hoặc modal giỏ hàng
  openCartForm: boolean;
  setOpenCartForm: (value: boolean) => void;

  addToCart: (product: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: number | string) => void;
  updateQuantity: (id: number | string, type: "increase" | "decrease") => void;

  cartCount: () => number;
}

// Tạo store với TypeScript
export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cartItems: [],

      openCartForm: false,
      setOpenCartForm: (value: boolean) => set({ openCartForm: value }),

      // Thêm sản phẩm vào giỏ
      addToCart: (product) =>
        set((state) => {
          const existingItem = state.cartItems.find(
            (item) => item.id === product.id
          );

          if (existingItem) {
            // Đã có → tăng số lượng
            return {
              cartItems: state.cartItems.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }

          // Chưa có → thêm mới với quantity = 1
          return {
            cartItems: [...state.cartItems, { ...product, quantity: 1 }],
          };
        }),

      // Xóa sản phẩm khỏi giỏ
      removeFromCart: (id) =>
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== id),
        })),

      // Tăng/giảm số lượng
      updateQuantity: (id, type) =>
        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity:
                    type === "increase"
                      ? item.quantity + 1
                      : Math.max(1, item.quantity - 1),
                }
              : item
          ),
        })),

      // Tính tổng số lượng món hàng trong giỏ
      cartCount: () => {
        return get().cartItems.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: "cart-storage", // key trong localStorage
    }
  )
);
