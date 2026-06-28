import React from 'react';

const REVIEWS = [
  { initial:'P', color:'bg-ember text-white', name:'Priya Nair', loc:'Kochi, Kerala', text:'"The hexagon clock is the first thing every guest notices. The glow at night is magical — photos don\'t do it justice."' },
  { initial:'R', color:'bg-bark-700 text-ember-light', name:'Rohan Mehta', loc:'Pune, Maharashtra', text:'"Ordered the cage pendants for my café. Solid build, beautiful warm light, and they packed it so well nothing moved in transit."' },
  { initial:'A', color:'bg-ember text-white', name:'Ananya Sharma', loc:'Jaipur, Rajasthan', text:'"They made a custom clock in my exact size for a wedding gift. The couple loved it. Genuinely the best handmade décor I\'ve found."' },
];

export default function Reviews() {
  return (
    <section id="reviews" className="bg-wood-200">
      <div className="max-w-[1240px] mx-auto px-6 py-20">
        <div className="text-center mb-11">
          <p className="text-[12.5px] tracking-[.24em] uppercase text-ember font-semibold mb-3.5">Loved across India</p>
          <h2 className="font-serif font-semibold text-clamp-h2 leading-[1.05]">What our customers say</h2>
        </div>
        <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}>
          {REVIEWS.map(r => (
            <div key={r.name} className="bg-[#FBF6EC] rounded-xl p-7 border border-bark-500/8">
              <div className="text-ember-light text-base tracking-[2px] mb-3.5">★★★★★</div>
              <p className="text-[15.5px] leading-[1.65] text-bark-300 mb-5">{r.text}</p>
              <div className="flex items-center gap-3">
                <span className={`w-[42px] h-[42px] rounded-full ${r.color} flex items-center justify-center font-bold font-serif text-xl shrink-0`}>{r.initial}</span>
                <div>
                  <div className="font-semibold text-[15px]">{r.name}</div>
                  <div className="text-[13px] text-wood-800">{r.loc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
