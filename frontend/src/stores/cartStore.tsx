import { create } from "zustand";
import { Product } from "../components/ppProducts";
import { toast, Toaster } from "sonner";
import { createJSONStorage, persist } from "zustand/middleware";
<Toaster richColors className="  z-[999]" position="bottom-right" />;

type CartState = {
  cartItems: Product[];
  addToCart: (item: Product, quantity: number) => void;
  UpdateQuantity: (productId: number, quantity: number) => void;
  TotalPrice: () => number;
  likePost: (item: Product) => void;
  RemoveCart: (itemId: number) => void;
  clearCart: () => void;
  isInCart: (ProductId: number) => boolean;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cartItems: [],
      addToCart: (item: Product, quantity: number) => {
        if (!item) return;
        const { cartItems } = get();
        const existingItem = cartItems.find(
          (cartItem) => cartItem.id === item.id
        );
        if (existingItem) {
          toast.warning(
            "Item is Already in Your cart, Click on the cart icon to update Quantity"
          );
          return;
        } else {
          set((state) => ({
            cartItems: [...state.cartItems, { ...item, quantity }],
          }));
        }
      },
      UpdateQuantity: (productId: number, quantity: number) => {
        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item.id === productId ? { ...item, quantity } : item
          ),
        }));
      },
      TotalPrice: () => {
        const { cartItems } = get();
        return cartItems.reduce(
          (total, item) => total + item.price * (item.quantity || 1),
          0
        );
      },
      likePost: (item: Product) => {
        set((state) => ({
          cartItems: [...state.cartItems, item],
        }));
      },
      RemoveCart: (itemId: number) => {
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== itemId),
        }));
      },
      clearCart: () => {
        set({ cartItems: [] });
      },
      isInCart: (productId: number) => {
        const { cartItems } = get();
        return cartItems.some((cartItem) => cartItem.id === productId);
      },
    }),
    {
      name: "ProductCart", // 📝 this is the key in localStorage
      storage: createJSONStorage(() => localStorage), // (optional) defaults to localStorage
    }
  )
);
