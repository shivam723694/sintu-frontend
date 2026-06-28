import React, { useEffect } from 'react';
import { useCart } from '../CartContext';
import { money } from '../lib/money';

export default function CartDrawer({ open, onClose, onCheckout }) {
  const { cart, dispatch } = useCart();

  // Fetch product details from the API to get prices/names for display
  const [products, setProducts] = React.useState({});
  useEffect(() => {
    if (!cart.length) return;
    fetch('/api/products').then(r => r.json()).then(list => {
      const map = {};
      list.forEach(p => { map[p.id] = p; });
      setProducts(map);
    });
  }, [cart.length]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const subtotal = cart.reduce((t, x) => {
    const p = products[x.id];
    return t + (p ? p.price * x.qty : 0);
  }, 0);
  const count = cart.reduce((t, x) => t + x.qty, 0);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] bg-[rgba(16,10,6,.55)] animate-fade" onClick={onClose}>
      <div
        className="absolute top-0 right-0 h-full w-[min(430px,92vw)] bg-wood-100 shadow-[-20px_0_60px_-20px_rgba(0,0,0,.5)] flex flex-col animate-slide"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-bark-500/12">
          <div className="font-serif text-[26px] font-semibold">Your Cart</div>
          <button onClick={onClose} className="bg-transparent border-none text-[24px] cursor-pointer text-bark-900 leading-none">✕</button>
        </div>

        {count === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-10 text-center">
            <div className="text-[46px] opacity-40">🛒</div>
            <div className="font-serif text-[24px]">Your cart is empty</div>
            <p className="text-wood-800 m-0 text-[14.5px]">Add a glowing piece to get started.</p>
            <button onClick={onClose} className="bg-ember text-wood-50 border-none px-6 py-3 rounded-[7px] font-sans font-semibold text-[15px] cursor-pointer">
              Browse the collection
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-2">
              {cart.map(x => {
                const p = products[x.id];
                if (!p) return null;
                return (
                  <div key={x.id} className="flex gap-3.5 py-4 border-b border-bark-500/10">
                    <img src={`/${p.img}`} alt={p.name} className="w-[74px] h-[74px] object-cover rounded-lg bg-bark-700 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-serif text-lg font-semibold leading-[1.2]">{p.name}</div>
                      <div className="text-[13.5px] text-wood-800 mt-0.5 mb-2.5">{money(p.price)} each</div>
                      <div className="flex items-center justify-between gap-2.5">
                        <div className="flex items-center border border-bark-500/20 rounded-[7px] overflow-hidden">
                          <button onClick={() => dispatch({ type:'SET_QTY', id:x.id, qty:x.qty-1 })} className="bg-transparent border-none w-[30px] h-[30px] text-[17px] cursor-pointer text-bark-900">−</button>
                          <span className="min-w-[28px] text-center font-semibold text-sm">{x.qty}</span>
                          <button onClick={() => dispatch({ type:'SET_QTY', id:x.id, qty:x.qty+1 })} className="bg-transparent border-none w-[30px] h-[30px] text-[17px] cursor-pointer text-bark-900">+</button>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-[15px]">{money(p.price * x.qty)}</span>
                          <button onClick={() => dispatch({ type:'REMOVE', id:x.id })} className="bg-transparent border-none text-[12.5px] text-[#B0795A] cursor-pointer underline">Remove</button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-bark-500/14 px-6 py-5 bg-wood-200">
              <div className="flex justify-between text-[14.5px] text-bark-200 mb-2"><span>Subtotal</span><span>{money(subtotal)}</span></div>
              <div className="flex justify-between text-[14.5px] text-bark-200 mb-3.5"><span>Shipping</span><span className="text-[#2E7D32] font-semibold">Free</span></div>
              <div className="flex justify-between items-baseline mb-4">
                <span className="font-serif text-[22px] font-semibold">Total</span>
                <span className="font-serif text-[26px] font-bold">{money(subtotal)}</span>
              </div>
              <button onClick={onCheckout} className="w-full bg-bark-700 text-[#F6E9D2] border-none py-4 rounded-lg font-sans font-semibold text-base cursor-pointer hover:bg-bark-600 transition-colors">
                Checkout →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
