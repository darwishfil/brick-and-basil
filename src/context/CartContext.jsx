import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  function addToCart(dish) {
    const found = items.find((item) => item.id === dish.id);
    if (found) {
      setItems(items.map((item) =>
        item.id === dish.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setItems([...items, { ...dish, qty: 1 }]);
    }
  }

  function changeQty(id, amount) {
    const updated = items.map((item) =>
      item.id === id ? { ...item, qty: item.qty + amount } : item
    );
    setItems(updated.filter((item) => item.qty > 0));
  }

  function removeFromCart(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{ items, count, total, addToCart, changeQty, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}