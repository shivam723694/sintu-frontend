import React, { useEffect, useState } from 'react';
import { useCart } from '../CartContext';
import { useWishlist } from '../WishlistContext';
import { money } from '../lib/money';

const CAT_LABELS = { clocks: 'Wall Clock', lamps: 'Lamp & Lantern', string: 'String Light' };

export default function QuickViewModal({ product: p, onClose, onAdded }) {
  const { dispatch } = useCart();
  const { liked, toggle } = useWishlist();
  const isLiked = liked.has(p.id);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) dispatch({ type: 'ADD', id: p.id });
    onAdded();
  };

  return (
    <div className="fixed inset-0 z-[93] bg-[rgba(8,5,2,.78)] flex items-center justify-center p-5 animate-fade overflow-y-auto backdrop-blur-[3px]" onClick={onClose}>
      <div className="bg-wood-100 rounded-2xl w-[min(880px,100%)] overflow-hidden flex flex-wrap animate-pop shadow-[0_60px_120px_-20px_rgba(0,0,0,.75)]" onClick={e => e.stopPropagation()}>

        {/* Image */}
        <div className="flex-[1_1_340px] min-w-[280px] bg-bark-700 relative overflow-hidden">
          <img src={`/${p.img}`} alt={p.name} className="w-full h-full min-h-[340px] max-h-[600px] object-cover block" />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,6,3,.25)] to-transparent pointer-events-none" />

          {/* Like on image */}
          <button
            onClick={e => { e.stopPropagation(); toggle(p.id); }}
            className={`absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center border-none cursor-pointer transition-all duration-200 shadow-[0_4px_16px_rgba(0,0,0,.25)] ${isLiked ? 'bg-[#E8433A]' : 'bg-wood-100/88 backdrop-blur-sm hover:bg-wood-100'}`}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill={isLiked ? 'white' : 'none'} stroke={isLiked ? 'none' : '#4A3825'} strokeWidth="1.8">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>

          {p.tag && (
            <span className="absolute top-4 left-4 bg-bark-700/88 backdrop-blur-sm text-ember-light text-[10px] font-bold tracking-[.14em] uppercase px-3 py-1.5 rounded-full">
              {p.tag}
            </span>
          )}
        </div>

        {/* Details */}
        <div className="flex-[1_1_320px] min-w-[280px] p-8 flex flex-col">
          <div className="flex justify-between items-center mb-1">
            <div className="text-[10.5px] tracking-[.22em] uppercase text-ember font-bold">{CAT_LABELS[p.category] || p.category}</div>
            <button onClick={onClose} className="w-9 h-9 rounded-full flex items-center justify-center bg-transparent border-none text-[18px] cursor-pointer text-bark-100 hover:text-bark-500 hover:bg-wood-200 transition-all">✕</button>
          </div>

          <h2 className="font-serif text-[30px] font-semibold mt-2 mb-2.5 leading-[1.08]">{p.name}</h2>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-ember-light text-[14px] tracking-[1.5px]">★★★★★</span>
            <span className="text-[12.5px] text-wood-700">{p.rating}</span>
          </div>

          <p className="text-[15px] leading-[1.65] text-bark-200 mb-5">{p.blurb}</p>

          <ul className="list-none p-0 mb-6 grid gap-2.5 text-[13.5px] text-bark-200">
            {['Handmade from reclaimed wood', 'Warm LED / Edison lighting included', 'Made to order in 7–10 days'].map(f => (
              <li key={f} className="flex gap-2.5 items-start"><span className="text-ember mt-px shrink-0">✦</span>{f}</li>
            ))}
          </ul>

          <div className="mt-auto">
            <div className="flex items-center gap-4 mb-4">
              <span className="font-serif text-[36px] font-bold leading-none">{money(p.price)}</span>
              <div className="flex items-center border border-bark-500/18 rounded-xl overflow-hidden bg-wood-50">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="bg-transparent border-none w-10 h-10 text-[18px] cursor-pointer text-bark-300 hover:bg-wood-200 transition-colors">−</button>
                <span className="min-w-[36px] text-center font-semibold text-[15px]">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="bg-transparent border-none w-10 h-10 text-[18px] cursor-pointer text-bark-300 hover:bg-wood-200 transition-colors">+</button>
              </div>
            </div>
            <button
              onClick={handleAdd}
              className="w-full bg-ember text-wood-50 border-none py-4 rounded-xl font-sans font-semibold text-[15.5px] cursor-pointer hover:bg-ember-dark transition-colors shadow-[0_10px_30px_-8px_rgba(194,87,27,.5)]"
            >
              Add {qty > 1 ? `${qty} × ` : ''}to cart · {money(p.price * qty)}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
