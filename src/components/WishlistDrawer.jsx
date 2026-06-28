import React, { useEffect, useState } from 'react';
import { useWishlist } from '../WishlistContext';
import { useCart } from '../CartContext';
import { money } from '../lib/money';

export default function WishlistDrawer({ open, onClose, onAddedToCart }) {
  const { liked, toggle } = useWishlist();
  const { dispatch } = useCart();
  const [products, setProducts] = useState({});

  useEffect(() => {
    if (!liked.size) return;
    fetch('/api/products').then(r => r.json()).then(list => {
      const map = {};
      list.forEach(p => { map[p.id] = p; });
      setProducts(map);
    });
  }, [liked.size]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const likedProducts = [...liked].map(id => products[id]).filter(Boolean);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[91] bg-[rgba(16,10,6,.55)] animate-fade" onClick={onClose}>
      <div
        className="absolute top-0 right-0 h-full w-[min(420px,92vw)] bg-wood-100 shadow-[-20px_0_60px_-20px_rgba(0,0,0,.5)] flex flex-col animate-slide"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-bark-500/12">
          <div className="flex items-center gap-2.5">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#C2571B" stroke="none">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <div className="font-serif text-[24px] font-semibold">Wishlist</div>
          </div>
          <button onClick={onClose} className="bg-transparent border-none text-[22px] cursor-pointer text-bark-900 leading-none">✕</button>
        </div>

        {likedProducts.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-10 text-center">
            <div className="w-[72px] h-[72px] rounded-full bg-wood-200 flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C8B392" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <div className="font-serif text-[22px]">Nothing saved yet</div>
            <p className="text-wood-800 text-[14px] m-0">Tap the heart on any product to save it here.</p>
            <button onClick={onClose} className="bg-ember text-wood-50 border-none px-6 py-2.5 rounded-lg font-semibold text-[14px] cursor-pointer">
              Browse collection
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 py-3">
            {likedProducts.map(p => (
              <div key={p.id} className="flex gap-4 py-4 border-b border-bark-500/10">
                <img src={`/${p.img}`} alt={p.name} className="w-[72px] h-[72px] object-cover rounded-xl bg-bark-700 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-serif text-[17px] font-semibold leading-[1.2] mb-0.5">{p.name}</div>
                  <div className="text-[13px] text-wood-800 mb-2.5">{money(p.price)}</div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { dispatch({ type: 'ADD', id: p.id }); onAddedToCart(); onClose(); }}
                      className="bg-ember text-wood-50 border-none px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold cursor-pointer hover:bg-ember-dark transition-colors"
                    >
                      Add to cart
                    </button>
                    <button
                      onClick={() => toggle(p.id)}
                      className="bg-transparent border border-bark-500/20 text-bark-200 px-3 py-1.5 rounded-lg text-[12.5px] font-semibold cursor-pointer hover:bg-wood-200 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
