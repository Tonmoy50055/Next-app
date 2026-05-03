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
    removeItem: (id: string | number, size: string) => void
    clearCart: () => void
    getCartCount: () => number
    getCartTotal: () => number
    addItem: (item: CartItem) => void
    Decrement: (id: string | number, size: string) => void
    isDrawerOpen?: boolean
    setIsDrawerOpen: (isDrawerOpen: boolean) => void
}

export const useCartStore = create<CartState>((set, get) => ({
    cartItems: [],

    setCartItems: (data) => set({ cartItems: data }),

    Decrement: (id: string | number, size: string) =>
        set((state) => ({
            cartItems: state.cartItems
                .map((item) =>
                    (item.id === id && item.size === size)
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0),
        })),

    removeItem: (id: string | number, size: string) =>
        set((state) => ({
            cartItems: state.cartItems.filter(
                (item) => !(item.id === id && item.size === size)
            ),
        })),

    clearCart: () => set({ cartItems: [] }),

    getCartCount: () => get().cartItems.reduce((acc, item) => acc + item.quantity, 0),
    getCartTotal: () => get().cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0),
    setIsDrawerOpen: (isDrawerOpen: boolean) => set({ isDrawerOpen }),

    addItem: (newItem: CartItem) => {
        const { cartItems } = get();

        const existingItem = cartItems.find(
            (item) => item?.id === newItem?.id && item?.size === newItem?.size
        );

        if (existingItem) {
            set({
                cartItems: cartItems.map((item) =>
                    item?.id === newItem?.id && item?.size === newItem?.size
                        ? { ...item, quantity: item?.quantity + 1 }
                        : item
                ),
            });
        } else {
            set({ cartItems: [...cartItems, { ...newItem, quantity: 1 }] });
        }
    },
}))