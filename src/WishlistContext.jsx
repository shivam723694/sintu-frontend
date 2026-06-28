import React, { createContext, useContext, useState, useEffect } from 'react';

const WishlistContext = createContext(null);

function load() {
  try { return new Set(JSON.parse(localStorage.getItem('wcd_wishlist') || '[]')); }
  catch { return new Set(); }
}

export function WishlistProvider({ children }) {
  const [liked, setLiked] = useState(load);

  useEffect(() => {
    try { localStorage.setItem('wcd_wishlist', JSON.stringify([...liked])); } catch {}
  }, [liked]);

  const toggle = (id) => setLiked(prev => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  return (
    <WishlistContext.Provider value={{ liked, toggle, count: liked.size }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() { return useContext(WishlistContext); }
