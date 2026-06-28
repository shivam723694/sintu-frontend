import React, { useState, useEffect } from 'react';
import { useCart } from '../CartContext';
import { placeOrder } from '../api';
import { money } from '../lib/money';

export default function CheckoutModal({ open, onClose, onBack, onOrderPlaced }) {
  const { cart, dispatch } = useCart();
  const [products, setProducts] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(list => {
      const map = {};
      list.forEach(p => { map[p.id] = p; });
      setProducts(map);
    });
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const subtotal = cart.reduce((t, x) => {
    const p = products[x.id];
    return t + (p ? p.price * x.qty : 0);
  }, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    setSubmitting(true);
    try {
      const { orderId, total } = await placeOrder({
        customer_name: fd.get('name'),
        phone: fd.get('phone'),
        pincode: fd.get('pincode'),
        address: fd.get('address'),
        payment: fd.get('payment'),
        items: cart.map(x => ({ id: x.id, qty: x.qty })),
      });
      dispatch({ type: 'CLEAR' });
      onOrderPlaced(orderId, total);
    } catch (err) {
      alert('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[95] bg-[rgba(16,10,6,.62)] flex items-center justify-center p-5 animate-fade overflow-y-auto" onClick={onClose}>
      <div className="bg-wood-100 rounded-[14px] w-[min(900px,100%)] max-h-[92vh] overflow-y-auto flex flex-wrap animate-pop shadow-[0_40px_90px_-30px_rgba(0,0,0,.6)]" onClick={e => e.stopPropagation()}>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-[1_1_380px] min-w-[300px] p-8">
          <div className="flex items-center justify-between mb-1.5">
            <div className="font-serif text-[30px] font-semibold">Checkout</div>
            <button type="button" onClick={onClose} className="bg-transparent border-none text-[22px] cursor-pointer text-bark-900">✕</button>
          </div>
          <p className="text-[13.5px] text-wood-800 mb-5">Cash on delivery &amp; online payment available. We'll confirm on WhatsApp.</p>

          <div className="grid gap-3.5">
            <label className="block">
              <span className="text-[12.5px] font-semibold text-bark-200 tracking-[.03em]">Full name</span>
              <input name="name" required placeholder="Your name" className="mt-1.5 w-full px-3.5 py-3 border border-bark-500/20 rounded-lg font-sans text-[15px] bg-[#FBF6EC] outline-none focus:border-ember" />
            </label>

            <div className="flex gap-3 flex-wrap">
              <label className="flex-[1_1_150px] block">
                <span className="text-[12.5px] font-semibold text-bark-200 tracking-[.03em]">Phone / WhatsApp</span>
                <input name="phone" required placeholder="+91" className="mt-1.5 w-full px-3.5 py-3 border border-bark-500/20 rounded-lg font-sans text-[15px] bg-[#FBF6EC] outline-none focus:border-ember" />
              </label>
              <label className="flex-[1_1_150px] block">
                <span className="text-[12.5px] font-semibold text-bark-200 tracking-[.03em]">Pincode</span>
                <input name="pincode" required placeholder="6-digit" className="mt-1.5 w-full px-3.5 py-3 border border-bark-500/20 rounded-lg font-sans text-[15px] bg-[#FBF6EC] outline-none focus:border-ember" />
              </label>
            </div>

            <label className="block">
              <span className="text-[12.5px] font-semibold text-bark-200 tracking-[.03em]">Delivery address</span>
              <textarea name="address" required rows={3} placeholder="House, street, area, city, state" className="mt-1.5 w-full px-3.5 py-3 border border-bark-500/20 rounded-lg font-sans text-[15px] bg-[#FBF6EC] outline-none focus:border-ember resize-y" />
            </label>

            <label className="block">
              <span className="text-[12.5px] font-semibold text-bark-200 tracking-[.03em]">Payment method</span>
              <select name="payment" className="mt-1.5 w-full px-3.5 py-3 border border-bark-500/20 rounded-lg font-sans text-[15px] bg-[#FBF6EC] outline-none">
                <option>Cash on Delivery</option>
                <option>UPI / Online Payment</option>
                <option>Bank Transfer</option>
              </select>
            </label>
          </div>

          <button type="submit" disabled={submitting} className="w-full mt-5 bg-ember text-wood-50 border-none py-4 rounded-lg font-sans font-semibold text-base cursor-pointer hover:bg-ember-dark transition-colors disabled:opacity-60">
            {submitting ? 'Placing order…' : `Place order · ${money(subtotal)}`}
          </button>
          <button type="button" onClick={onBack} className="w-full mt-2.5 bg-transparent border-none text-wood-800 text-[13.5px] cursor-pointer underline">
            ← Back to cart
          </button>
        </form>

        {/* Summary */}
        <div className="flex-[1_1_260px] min-w-[240px] bg-bark-700 text-[#E8D3B0] p-8">
          <div className="font-serif text-[22px] font-semibold text-[#F6E9D2] mb-4">Order summary</div>
          <div className="grid gap-3.5 mb-5">
            {cart.map(x => {
              const p = products[x.id];
              if (!p) return null;
              return (
                <div key={x.id} className="flex gap-3 items-center">
                  <img src={`/${p.img}`} className="w-[50px] h-[50px] object-cover rounded-[7px] shrink-0" alt={p.name} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-[#F6E9D2] leading-[1.25]">{p.name}</div>
                    <div className="text-[12.5px] text-[#A48A66]">Qty {x.qty}</div>
                  </div>
                  <div className="text-sm font-semibold text-[#F6E9D2] whitespace-nowrap">{money(p.price * x.qty)}</div>
                </div>
              );
            })}
          </div>
          <div className="border-t border-white/12 pt-4 grid gap-2">
            <div className="flex justify-between text-sm"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="flex justify-between text-sm"><span>Shipping</span><span className="text-[#7FC97F]">Free</span></div>
            <div className="flex justify-between items-baseline mt-1.5">
              <span className="font-serif text-xl text-[#F6E9D2]">Total</span>
              <span className="font-serif text-[24px] font-bold text-ember-light">{money(subtotal)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
