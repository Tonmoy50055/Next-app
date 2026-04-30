import { create } from 'zustand'

interface CartItem {
    id: string | number;
    name: string;
    size: string;
    price: number;
    image: string;
    quantity: number;
}

interface CartState {
    cartItems: CartItem[]
    setCartItems: (data: CartItem[]) => void
    removeItem: (id: string | number) => void
    clearCart: () => void
    getCartCount: () => number
    addItem: (item: CartItem) => void
    Decrement: (id: string | number) => void
}

export const useCartStore = create<CartState>((set, get) => ({
    cartItems: [],

    setCartItems: (data) => set({ cartItems: data }),

    Decrement: (id: string | number) =>
        set((state) => ({
            cartItems: state.cartItems
                .map((item) =>
                    item.id === id ? { ...item, quantity: item.quantity - 1 } : item
                )
                .filter((item) => item.quantity > 0),
        })),

    removeItem: (id) =>
        set((state) => ({
            cartItems: state.cartItems.filter((item) => item.id !== id),
        })),

    clearCart: () => set({ cartItems: [] }),

    getCartCount: () => get().cartItems.reduce((acc, item) => acc + item.quantity, 0),

    addItem: (newItem: CartItem) => {
        const { cartItems } = get();
        const existingItem = cartItems.find((item) => item.id === newItem.id);

        if (existingItem) {
            set({
                cartItems: cartItems.map((item) =>
                    item.id === newItem.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                ),
            });
        } else {
            set({ cartItems: [...cartItems, { ...newItem, quantity: 1 }] });
        }
    },
}))