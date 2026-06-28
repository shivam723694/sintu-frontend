import React, { useEffect } from 'react';
import { money } from '../lib/money';

export default function ConfirmModal({ orderId, total, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div className="fixed inset-0 z-[97] bg-[rgba(16,10,6,.7)] flex items-center justify-center p-5 animate-fade" onClick={onClose}>
      <div className="bg-wood-100 rounded-2xl max-w-[440px] w-full px-9 py-10 text-center animate-pop shadow-[0_40px_90px_-30px_rgba(0,0,0,.6)]" onClick={e => e.stopPropagation()}>
        <div className="w-[74px] h-[74px] rounded-full bg-ember text-white flex items-center justify-center text-[38px] mx-auto mb-5 shadow-[0_0_30px_-4px_rgba(194,87,27,.7)]">✓</div>
        <h2 className="font-serif text-[32px] font-semibold mb-2.5">Thank you!</h2>
        <p className="text-[15.5px] text-bark-200 leading-[1.6] mb-4">
          Your order is placed. We'll confirm the details on WhatsApp and start hand-building your piece.
        </p>
        <div className="bg-wood-200 rounded-[10px] px-4 py-4 mb-6">
          <div className="text-[12.5px] tracking-[.16em] uppercase text-wood-800">Order number</div>
          <div className="font-serif text-[26px] font-bold mt-1">{orderId}</div>
          <div className="text-sm text-bark-200 mt-2">Total paid: <strong>{money(total)}</strong></div>
        </div>
        <button onClick={onClose} className="w-full bg-bark-700 text-[#F6E9D2] border-none py-3.5 rounded-lg font-sans font-semibold text-[15.5px] cursor-pointer hover:bg-bark-600 transition-colors">
          Continue shopping
        </button>
      </div>
    </div>
  );
}
