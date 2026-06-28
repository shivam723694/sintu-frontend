import React from 'react';

export default function Story() {
  return (
    <section id="story" className="max-w-[1240px] mx-auto px-6 py-[84px]">
      <div className="flex flex-wrap gap-[50px] items-center">

        <div className="flex-[1_1_320px] min-w-[300px] relative">
          <img src="/assets/lamp-cage.jpg" alt="Lamps by the window" className="w-full h-[480px] object-cover rounded-[14px] shadow-[0_26px_60px_-30px_rgba(44,30,18,.6)]" />
          <div className="absolute -bottom-5 -right-2 bg-ember text-wood-50 px-6 py-4 rounded-xl shadow-[0_16px_34px_-16px_rgba(194,87,27,.7)] max-w-[200px]">
            <div className="font-serif text-[26px] font-semibold leading-[1.1]">Built by hand</div>
            <div className="text-[13px] text-[#FBE4CF] mt-1">No two pieces are exactly alike</div>
          </div>
        </div>

        <div className="flex-[1_1_380px] min-w-[300px]">
          <p className="text-[12.5px] tracking-[.24em] uppercase text-ember font-semibold mb-4">Our story</p>
          <h2 className="font-serif font-semibold text-clamp-h2 leading-[1.06] mb-5">A small workshop, a love for warm light</h2>
          <p className="text-[17px] leading-[1.7] text-bark-200 mb-4">
            Wooden Craft Decoration began with offcuts of timber and a simple idea — that light feels better when it comes through real wood. Every clock, lamp and lantern you see here is cut, sanded, lit and finished by hand in our workshop.
          </p>
          <p className="text-[17px] leading-[1.7] text-bark-200 mb-7">
            We reclaim wood that would otherwise be wasted, then layer hundreds of small pieces into faces and frames that catch a warm, amber glow. The result is décor with a heartbeat — made to be lived with for years.
          </p>
          <div className="flex gap-9 flex-wrap">
            {[['500+','Pieces lit & shipped'],['4.9★','Average rating'],['All India','Doorstep delivery']].map(([n,l]) => (
              <div key={l}>
                <div className="font-serif text-[38px] font-semibold text-ember">{n}</div>
                <div className="text-[13.5px] text-wood-800">{l}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
