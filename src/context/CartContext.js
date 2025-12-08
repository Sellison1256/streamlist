import React, { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import appendEvent from "../utils/eventLogger";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage("streamlist_cart", []);

  function addItem(item) {
    const existing = items.find((entry) => entry.id === item.id);
    let next;
    if (existing) {
      next = items.map((entry) =>
        entry.id === item.id
          ? { ...entry, quantity: entry.quantity + item.quantity }
          : entry
      );
    } else {
      next = [...items, item];
    }
    setItems(next);
    appendEvent({
      type: "CART_ADD",
      payload: { id: item.id, title: item.title, quantity: item.quantity, price: item.price }
    });
  }

  function updateQuantity(id, quantity) {
    const safeQuantity = quantity < 1 ? 1 : quantity;
    const next = items.map((entry) =>
      entry.id === id ? { ...entry, quantity: safeQuantity } : entry
    );
    setItems(next);
    appendEvent({
      type: "CART_UPDATE_QUANTITY",
      payload: { id, quantity: safeQuantity }
    });
  }

  function removeItem(id) {
    const item = items.find((entry) => entry.id === id);
    const next = items.filter((entry) => entry.id !== id);
    setItems(next);
    appendEvent({
      type: "CART_REMOVE",
      payload: { id, title: item ? item.title : "" }
    });
  }

  function clearCart() {
    setItems([]);
    appendEvent({
      type: "CART_CLEAR",
      payload: {}
    });
  }

  const value = {
    items,
    addItem,
    updateQuantity,
    removeItem,
    clearCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
