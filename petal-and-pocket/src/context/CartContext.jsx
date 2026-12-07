import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "petal-pocket-cart";

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems((items) => {
      const found = items.find((item) => item.id === product.id);
      return found
        ? items.map((item) => item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item)
        : [...items, { ...product, quantity: 1 }];
    });
  };

  const increaseQuantity = (id) => setCartItems((items) =>
    items.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
  );

  const decreaseQuantity = (id) => setCartItems((items) =>
    items.map((item) => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
      .filter((item) => item.quantity > 0)
  );

  const removeFromCart = (id) => setCartItems((items) => items.filter((item) => item.id !== id));
  const clearCart = () => setCartItems([]);
  const itemCount = useMemo(() => cartItems.reduce((sum, item) => sum + item.quantity, 0), [cartItems]);
  const cartTotal = useMemo(() => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0), [cartItems]);

  return (
    <CartContext.Provider value={{
      cartItems, addToCart, increaseQuantity, decreaseQuantity,
      removeFromCart, clearCart, itemCount, cartTotal
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}