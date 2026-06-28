import React from 'react';

export default function Hero() {
  return (
    <section id="top" className="min-h-[100svh] bg-[#100A06] text-[#F6E9D2] flex items-center relative overflow-hidden">

      {/* Ambient glow */}
      <div className="absolute top-[15%] right-[28%] w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(194,87,27,.14),transparent_65%)] pointer-events-none" />
      <div className="absolute bottom-0 left-[10%] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(232,163,61,.07),transparent_70%)] pointer-events-none" />

      <div className="max-w-[1320px] mx-auto px-6 py-20 lg:py-0 w-full flex flex-wrap items-center gap-12">

        {/* Text */}
        <div className="flex-[1_1_480px] min-w-[320px] relative z-10">
          <div className="flex items-center gap-3 mb-9">
            <span className="w-8 h-px bg-ember-light" />
            <span className="text-[10.5px] tracking-[.32em] uppercase text-ember-light font-semibold">New Collection · 2025</span>
          </div>

          <h1 className="font-serif font-semibold text-clamp-hero leading-[.92] tracking-[-0.02em] mb-8">
            Wood<br />
            that <em className="not-italic text-ember-light">glows</em><br />
            <span className="text-[#8A6A42]">with warmth.</span>
          </h1>

          <p className="text-[17px] leading-[1.72] text-[#9A8168] max-w-[440px] mb-10">
            Handmade wall clocks, pendant lamps and ember string lights — each one cut, lit and finished by hand, then shipped to your door across India.
          </p>

          <div className="flex flex-wrap gap-3.5 mb-14">
            <a href="/shop" className="inline-flex items-center gap-3 bg-ember text-[#FBF0E4] no-underline px-8 py-4 rounded-xl font-semibold text-[15px] shadow-[0_16px_48px_-10px_rgba(194,87,27,.65)] hover:bg-ember-dark hover:-translate-y-0.5 hover:shadow-[0_20px_48px_-8px_rgba(194,87,27,.75)] transition-all">
              Explore Collection
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a href="/custom-order" className="inline-flex items-center gap-3 text-[#B49B79] no-underline px-8 py-4 rounded-xl font-semibold text-[15px] border border-[rgba(180,155,121,.22)] hover:border-[rgba(180,155,121,.55)] hover:text-[#D8C4A6] transition-all">
              Custom Order
            </a>
          </div>

          <div className="flex gap-10 border-t border-white/[.07] pt-8 flex-wrap">
            {[['500+','Pieces crafted'],['4.9 ★','Avg. rating'],['All India','Free shipping']].map(([val, lbl]) => (
              <div key={lbl}>
                <div className="font-serif text-[28px] font-semibold text-[#E8D3B0]">{val}</div>
                <div className="text-[12px] text-[#5A4632] tracking-[.05em] mt-0.5">{lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="flex-[1_1_420px] min-w-[300px] flex justify-center lg:justify-end relative">
          <div className="relative max-w-[500px] w-full">
            <div className="absolute inset-[5%_10%] rounded-full bg-[radial-gradient(circle,rgba(232,163,61,.28),transparent_65%)] blur-[50px] animate-glow" />

            <div className="relative rounded-2xl overflow-hidden shadow-[0_60px_120px_-20px_rgba(0,0,0,.95),0_0_0_1px_rgba(255,255,255,.05)]">
              <img src="/assets/clock-ember.jpg" alt="Ember hexagon LED wall clock" className="w-full h-[580px] object-cover block" />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,6,3,.3)] to-transparent" />
            </div>

            {/* Floating price badge */}
            <div className="absolute -left-6 top-10 bg-ember px-5 py-3.5 rounded-2xl shadow-[0_20px_48px_-8px_rgba(194,87,27,.65)] animate-float">
              <div className="text-[9.5px] tracking-[.22em] text-[#FBE4CF] uppercase font-semibold mb-0.5">Bestseller</div>
              <div className="font-serif text-[24px] font-bold text-white leading-none">₹4,990</div>
            </div>

            {/* Floating review */}
            <div className="absolute -right-5 bottom-14 bg-wood-100 rounded-2xl px-4 py-3.5 max-w-[186px] shadow-[0_24px_48px_-10px_rgba(0,0,0,.45)] animate-float" style={{animationDelay:'2s'}}>
              <div className="text-ember text-[11px] tracking-[2px] mb-1.5">★★★★★</div>
              <p className="text-[12px] text-bark-300 leading-[1.45] m-0">"The glow at night is absolutely magical."</p>
              <p className="text-[11px] text-wood-700 mt-1.5 m-0 font-semibold">— Priya N., Kochi</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[9.5px] tracking-[.35em] uppercase text-[#5A4632]">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#5A4632] to-transparent" />
      </div>
    </section>
  );
}
