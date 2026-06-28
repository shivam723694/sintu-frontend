import React from 'react';

const ITEMS = [
  { title: 'Made to order',       body: 'Each piece is built after you order, so it\'s fresh and finished by hand. Most orders are ready to ship in 7–10 days.' },
  { title: 'Shipping across India', body: 'Free doorstep delivery anywhere in India, with a tracking link on dispatch. Typically 3–6 days in transit.' },
  { title: 'Safe packaging',       body: 'Every order is wrapped in foam and double-boxed so the wood and bulbs reach you in perfect condition.' },
  { title: 'Caring for wood',      body: 'Wipe with a dry, soft cloth. Keep away from direct rain. Use only the LED/Edison bulbs we provide for a safe, warm glow.' },
];

export default function Delivery() {
  return (
    <section className="bg-bark-700 text-[#F6E9D2]">
      <div className="max-w-[1240px] mx-auto px-6 py-[74px]">
        <div className="text-center mb-12">
          <p className="text-[12.5px] tracking-[.24em] uppercase text-ember-light font-semibold mb-3.5">Good to know</p>
          <h2 className="font-serif font-semibold text-clamp-h2-sm">Delivery &amp; care</h2>
        </div>
        <div className="grid gap-7" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))' }}>
          {ITEMS.map(item => (
            <div key={item.title} className="border-t-2 border-ember-light/50 pt-5">
              <div className="font-serif text-[24px] font-semibold mb-2.5 text-ember-light">{item.title}</div>
              <p className="text-[14.5px] leading-[1.6] text-[#C8B392] m-0">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
