import React from 'react';

const collections = [
  { img: '/assets/clock-square.jpg',  name: 'Wall Clocks',      sub: 'Glowing numerals on reclaimed timber', count: '5 designs', cat: 'clocks' },
  { img: '/assets/lamp-lantern.jpg',  name: 'Lamps & Lanterns', sub: 'Pendant cages & fretwork lanterns',    count: '3 designs', cat: 'lamps'  },
  { img: '/assets/cubes.jpg',         name: 'String Lights',    sub: 'Ember cube cascades for festive walls', count: '3 designs', cat: 'string' },
];

export default function Collections({ onCategoryClick }) {
  return (
    <section id="collections" className="max-w-[1320px] mx-auto px-6 pt-[100px] pb-10">
      <div className="text-center mb-14">
        <p className="text-[10.5px] tracking-[.3em] uppercase text-ember font-semibold mb-4">Browse by craft</p>
        <h2 className="font-serif font-semibold text-clamp-h2-lg leading-[1.05]">Three ways to bring<br className="hidden sm:block" /> the glow home</h2>
      </div>

      <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
        {collections.map(c => (
          <button
            key={c.cat}
            onClick={() => onCategoryClick(c.cat)}
            className="group relative rounded-2xl overflow-hidden block aspect-[4/5] cursor-pointer border-0 p-0 text-left shadow-[0_20px_50px_-20px_rgba(44,30,18,.4)] hover:shadow-[0_30px_60px_-20px_rgba(44,30,18,.55)] transition-shadow"
          >
            <img src={c.img} alt={c.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,6,3,.92)] via-[rgba(10,6,3,.25)] to-transparent" />
            <div className="absolute inset-0 bg-ember/0 group-hover:bg-ember/10 transition-colors duration-500" />

            <div className="absolute top-5 right-5 bg-white/10 backdrop-blur-md border border-white/12 text-[#E8D3B0] text-[10.5px] font-semibold tracking-[.1em] px-3 py-1.5 rounded-full">
              {c.count}
            </div>

            <div className="absolute left-0 right-0 bottom-0 p-7 text-[#F6E9D2]">
              <div className="font-serif text-[34px] font-semibold leading-[1.1] mb-2 group-hover:text-ember-light transition-colors duration-300">{c.name}</div>
              <div className="flex items-center gap-2 text-[13.5px] text-[#B49B79]">
                <span>{c.sub}</span>
                <span className="text-ember-light group-hover:translate-x-1.5 transition-transform duration-300 inline-block">→</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
