import React, { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import appendEvent from "../utils/eventLogger";

// Safe default context so consumers don't crash if provider is missing
const defaultContext = {
  items: [],
  addItem: () => {},
  updateQuantity: () => {},
  removeItem: () => {},
  clearCart: () => {},
};

const CartContext = createContext(defaultContext);

export function CartProvider({ children }) {
  const [storedItems, setStoredItems] = useLocalStorage("streamlist_cart", []);
  const items = Array.isArray(storedItems) ? storedItems : [];

  function addItem(item) {
    if (!item || typeof item.id === "undefined") return;
    const qty = Number(item.quantity) || 1;
    const price = typeof item.price !== "undefined" ? item.price : 0;
    const title = item.title || "";

    const existing = items.find((entry) => entry.id === item.id);
    let next;
    if (existing) {
      next = items.map((entry) =>
        entry.id === item.id
          ? { ...entry, quantity: (Number(entry.quantity) || 0) + qty }
          : entry
      );
    } else {
      next = [...items, { ...item, quantity: qty, price, title }];
    }
    setStoredItems(next);
    appendEvent({
      type: "CART_ADD",
      payload: { id: item.id, title, quantity: qty, price },
    });
  }

  function updateQuantity(id, quantity) {
    if (typeof id === "undefined") return;
    let q = Number(quantity);
    if (!Number.isFinite(q) || q < 1) q = 1;

    const next = items.map((entry) =>
      entry.id === id ? { ...entry, quantity: q } : entry
    );
    setStoredItems(next);
    appendEvent({
      type: "CART_UPDATE_QUANTITY",
      payload: { id, quantity: q },
    });
  }

  function removeItem(id) {
    if (typeof id === "undefined") return;
    const item = items.find((entry) => entry.id === id);
    const next = items.filter((entry) => entry.id !== id);
    setStoredItems(next);
    appendEvent({
      type: "CART_REMOVE",
      payload: { id, title: item ? item.title : "" },
    });
  }

  function clearCart() {
    setStoredItems([]);
    appendEvent({
      type: "CART_CLEAR",
      payload: {},
    });
  }

  const value = {
    items,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  return ctx || defaultContext;
}
