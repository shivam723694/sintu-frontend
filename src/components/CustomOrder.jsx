import React from 'react';

export default function CustomOrder() {
  return (
    <section id="custom" className="bg-bark-700 text-[#F6E9D2] mt-[60px]">
      <div className="max-w-[1240px] mx-auto px-6 py-20 flex flex-wrap gap-[50px] items-center">

        <div className="flex-[1_1_380px] min-w-[300px]">
          <p className="text-[12.5px] tracking-[.24em] uppercase text-ember-light font-semibold mb-4">Made just for you</p>
          <h2 className="font-serif font-semibold text-clamp-h2 leading-[1.05] mb-5">Dreaming of a one-of-a-kind piece?</h2>
          <p className="text-[17px] leading-[1.66] text-[#D8C4A6] max-w-[520px] mb-7">
            Tell us your wall, your size and your colour of glow. We design and hand-build custom clocks, chandeliers and signage from reclaimed wood — perfect for homes, cafés, restaurants and gifting.
          </p>
          <ul className="list-none p-0 m-0 mb-8 grid gap-3 text-[15px] text-[#E2CDA9]">
            {['Choose shape, size & glow colour','Share a reference photo on WhatsApp','Approve a preview before we build'].map(s => (
              <li key={s} className="flex gap-3"><span className="text-ember-light">✦</span>{s}</li>
            ))}
          </ul>
          <a href="/contact" className="inline-flex items-center gap-2 bg-ember text-wood-50 no-underline px-7 py-3.5 rounded-[7px] font-semibold text-[15.5px] hover:bg-ember-dark transition-colors">
            Start a custom order →
          </a>
        </div>

        <div className="flex-[1_1_320px] min-w-[280px] grid grid-cols-2 gap-3.5">
          <img src="/assets/clock-hex-day.jpg" alt="Clock in the workshop" className="w-full h-[230px] object-cover rounded-[10px] col-span-2" />
          <img src="/assets/lamp-cage2.jpg" alt="Pendant lamps" className="w-full h-[180px] object-cover rounded-[10px]" />
          <img src="/assets/clock-octagon.jpg" alt="Octagon clock" className="w-full h-[180px] object-cover rounded-[10px]" />
        </div>

      </div>
    </section>
  );
}
