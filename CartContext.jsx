import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = (book) =>
    setItems((prev) => {
      const ex = prev.find((i) => i.id === book.id);
      return ex
        ? prev.map((i) => (i.id === book.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...book, qty: 1 }];
    });

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const changeQty = (id, delta) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
    );

  const clearCart = () => setItems([]);

  const total = items.reduce((a, b) => a + b.price * b.qty, 0);
  const count = items.reduce((a, b) => a + b.qty, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, changeQty, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
