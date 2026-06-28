import React, { useState, useEffect } from 'react';
import { useCart } from '../CartContext';
import { useWishlist } from '../WishlistContext';

const NAV_ITEMS = [
  ['Collections', '/collections'],
  ['Shop', '/shop'],
  ['Custom', '/custom-order'],
  ['Our Story', '/our-story'],
  ['Reviews', '/reviews'],
];

export default function Header({ onCartOpen, onWishlistOpen, currentPath = '/' }) {
  const { cart } = useCart();
  const { count: wishCount } = useWishlist();
  const [scrolled, setScrolled] = useState(false);
  const cartCount = cart.reduce((t, x) => t + x.qty, 0);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 border-b border-bark-500/8 ${scrolled ? 'bg-wood-100/96 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,.07)]' : 'bg-wood-100/90 backdrop-blur-sm'}`}>
      <div className="max-w-[1320px] mx-auto px-6 py-4 flex items-center justify-between gap-6">

        {/* Logo */}
        <a href="/" className="flex items-center gap-3 no-underline shrink-0 group">
          <span className="w-[17px] h-[17px] bg-ember inline-block rotate-45 shadow-[0_0_16px_rgba(194,87,27,.5)] group-hover:shadow-[0_0_26px_rgba(194,87,27,.8)] transition-shadow" />
          <div className="flex flex-col leading-none">
            <span className="font-serif font-bold text-[20px] tracking-[.01em] text-bark-500">Wooden Craft</span>
            <span className="text-[9px] tracking-[.32em] text-wood-700 mt-0.5 uppercase">Decoration</span>
          </div>
        </a>

        {/* Nav */}
        <nav className="hidden lg:flex items-center gap-7 text-[13.5px] font-medium">
          {NAV_ITEMS.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className={`relative no-underline hover:text-ember transition-colors group ${
                currentPath === href || currentPath.startsWith(`${href}/`) ? 'text-ember' : 'text-bark-200'
              }`}
            >
              {label}
              <span className={`absolute -bottom-0.5 left-0 h-px bg-ember transition-all duration-300 ${
                currentPath === href || currentPath.startsWith(`${href}/`) ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          {/* Wishlist */}
          <button
            onClick={onWishlistOpen}
            className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-wood-200 transition-colors cursor-pointer border-none bg-transparent group"
            aria-label="Wishlist"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-bark-200 group-hover:text-ember transition-colors">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {wishCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#E8433A] text-white min-w-[17px] h-[17px] rounded-full text-[10px] font-bold flex items-center justify-center px-1 leading-none">
                {wishCount}
              </span>
            )}
          </button>

          {/* Cart */}
          <button
            onClick={onCartOpen}
            className="relative inline-flex items-center gap-2 bg-bark-500 text-wood-50 border-none px-5 py-[11px] rounded-lg font-sans font-semibold text-[13.5px] cursor-pointer hover:bg-bark-400 transition-colors"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            Cart
            {cartCount > 0 && (
              <span className="bg-ember text-white min-w-[20px] h-5 rounded-full text-[11px] font-bold flex items-center justify-center px-1.5 leading-none">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
