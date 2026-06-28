import React, { useState } from 'react';
import { money } from '../lib/money';
import { useWishlist } from '../WishlistContext';

const CAT_LABELS = { clocks: 'Wall Clock', lamps: 'Lamp & Lantern', string: 'String Light' };

export default function ProductCard({ product: p, onAdd, onQuickView }) {
  const { liked, toggle } = useWishlist();
  const isLiked = liked.has(p.id);
  const [burst, setBurst] = useState(false);

  const handleLike = (e) => {
    e.stopPropagation();
    toggle(p.id);
    if (!isLiked) { setBurst(true); setTimeout(() => setBurst(false), 420); }
  };

  return (
    <div className="group bg-[#FBF6EC] rounded-2xl overflow-hidden flex flex-col shadow-[0_6px_20px_-10px_rgba(44,30,18,.35)] hover:shadow-[0_28px_56px_-20px_rgba(44,30,18,.5)] hover:-translate-y-2 transition-all duration-300">

      {/* Image */}
      <div className="relative overflow-hidden cursor-pointer" onClick={onQuickView}>
        <img
          src={`/${p.img}`} alt={p.name}
          className="w-full h-[300px] object-cover bg-bark-700 group-hover:scale-[1.06] transition-transform duration-700 block"
          style={{ '--tw-scale-x': 'var(--scale, 1)', '--tw-scale-y': 'var(--scale, 1)' }}
        />

        {p.tag && (
          <span className="absolute top-3.5 left-3.5 bg-bark-700/88 backdrop-blur-sm text-ember-light text-[10px] font-bold tracking-[.14em] uppercase px-3 py-1.5 rounded-full">
            {p.tag}
          </span>
        )}

        {/* Like button */}
        <button
          onClick={handleLike}
          className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center border-none cursor-pointer transition-all duration-200 ${isLiked ? 'bg-[#E8433A] shadow-[0_4px_18px_rgba(232,67,58,.45)]' : 'bg-wood-100/82 backdrop-blur-sm hover:bg-wood-100'} ${burst ? 'animate-heartbeat' : ''}`}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill={isLiked ? 'white' : 'none'} stroke={isLiked ? 'none' : '#5A4632'} strokeWidth="1.8">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[rgba(10,6,3,.32)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end pb-4 px-4">
          <span className="text-[12px] font-semibold text-[#F6E9D2] tracking-[.08em] uppercase border border-[rgba(246,233,210,.38)] px-4 py-2 rounded-full backdrop-blur-sm">
            Quick view →
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-[10px] tracking-[.22em] uppercase text-ember font-bold mb-2">
          {CAT_LABELS[p.category] || p.category}
        </p>
        <h3 className="font-serif font-semibold text-[21px] leading-[1.15] mb-1.5">{p.name}</h3>
        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-ember-light text-[13px] tracking-[1.5px]">★★★★★</span>
          <span className="text-[12px] text-wood-700">{p.rating}</span>
        </div>
        <p className="text-[13.5px] leading-[1.6] text-bark-100 mb-4 flex-1 line-clamp-2">{p.blurb}</p>
        <div className="flex items-center justify-between gap-3 pt-3.5 border-t border-bark-500/8">
          <span className="font-serif text-[28px] font-bold leading-none">{money(p.price)}</span>
          <button
            onClick={onAdd}
            className="flex items-center gap-1.5 bg-bark-500 text-wood-50 border-none px-4 py-2.5 rounded-lg font-sans font-semibold text-[13px] cursor-pointer whitespace-nowrap hover:bg-ember transition-colors duration-200"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
