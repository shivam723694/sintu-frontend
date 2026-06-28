import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

function load() {
  try { return JSON.parse(localStorage.getItem('wcd_cart') || '[]'); } catch { return []; }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const idx = state.findIndex(x => x.id === action.id);
      if (idx >= 0) {
        const next = [...state];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...state, { id: action.id, qty: 1 }];
    }
    case 'SET_QTY': {
      return state.map(x => x.id === action.id ? { ...x, qty: action.qty } : x).filter(x => x.qty > 0);
    }
    case 'REMOVE':
      return state.filter(x => x.id !== action.id);
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(reducer, [], load);

  useEffect(() => {
    try { localStorage.setItem('wcd_cart', JSON.stringify(cart)); } catch {}
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
