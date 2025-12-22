import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const STORAGE_KEY = 'streamlist_cart_v1';

function safeParse(json, fallback) {
  try {
    const v = JSON.parse(json);
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

function clampQty(qty) {
  const n = Number(qty);
  if (!Number.isFinite(n)) return 1;
  return Math.max(1, Math.min(99, Math.floor(n)));
}

function toMoney(n) {
  const v = Number(n);
  return Number.isFinite(v) ? v : 0;
}

const CartContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return { ...state, items: Array.isArray(action.payload) ? action.payload : [] };
    case 'ADD': {
      const item = action.payload;
      if (!item || item.id == null) return state;
      const id = String(item.id);

      const existing = state.items.find((x) => String(x.id) === id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((x) =>
            String(x.id) === id ? { ...x, qty: clampQty((x.qty ?? 1) + 1) } : x
          ),
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            id,
            title: item.title ?? item.name ?? 'Untitled',
            poster: item.poster ?? item.poster_path ?? '',
            price: toMoney(item.price ?? 0),
            qty: clampQty(item.qty ?? 1),
          },
        ],
      };
    }
    case 'REMOVE': {
      const id = String(action.payload);
      return { ...state, items: state.items.filter((x) => String(x.id) !== id) };
    }
    case 'SET_QTY': {
      const { id, qty } = action.payload || {};
      if (id == null) return state;
      const targetId = String(id);
      const nextQty = clampQty(qty);

      return {
        ...state,
        items: state.items.map((x) => (String(x.id) === targetId ? { ...x, qty: nextQty } : x)),
      };
    }
    case 'CLEAR':
      return { ...state, items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  useEffect(() => {
    const stored = safeParse(localStorage.getItem(STORAGE_KEY), []);
    dispatch({ type: 'LOAD', payload: stored });
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items]);

  const api = useMemo(() => {
    const items = state.items;

    const totalQty = items.reduce((acc, x) => acc + clampQty(x.qty ?? 1), 0);
    const subtotal = items.reduce(
      (acc, x) => acc + toMoney(x.price) * clampQty(x.qty ?? 1),
      0
    );

    return {
      items,
      totalQty,
      subtotal,
      addItem: (item) => dispatch({ type: 'ADD', payload: item }),
      removeItem: (id) => dispatch({ type: 'REMOVE', payload: id }),
      setQty: (id, qty) => dispatch({ type: 'SET_QTY', payload: { id, qty } }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
    };
  }, [state.items]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
