import React from 'react';

const MSGS = [
  '✦ Free shipping across India on all orders',
  '✦ Handmade from reclaimed wood — no two pieces alike',
  '✦ Custom orders welcome · WhatsApp us your idea',
  '✦ 500+ happy customers · 4.9★ average rating',
  '✦ Made to order in 7–10 days · Ships safely pan-India',
  '✦ Cash on delivery & UPI available',
];

export default function AnnouncementBar() {
  return (
    <div className="bg-bark-700 text-ember-light text-[11.5px] tracking-[.12em] overflow-hidden py-2.5 select-none">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...MSGS, ...MSGS].map((m, i) => (
          <span key={i} className="mx-14 font-medium">{m}</span>
        ))}
      </div>
    </div>
  );
}
