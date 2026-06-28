import React from 'react';

const IMGS = [
  ['/assets/clock-hex-wall.jpg','Hex wall clock'],
  ['/assets/cubes2.jpg','Cube string lights'],
  ['/assets/clock-square2.jpg','Square clock'],
  ['/assets/lamp-lantern2.jpg','Lantern pendant'],
  ['/assets/lantern-magenta.jpg','Magenta lantern'],
  ['/assets/clock-round2.jpg','Round clock'],
  ['/assets/lamp-cage3.jpg','Cage lamp'],
  ['/assets/clock-octagon.jpg','Octagon clock'],
];

export default function Gallery() {
  return (
    <section id="gallery" className="max-w-[1240px] mx-auto px-6 py-[84px]">
      <div className="text-center mb-10">
        <p className="text-[12.5px] tracking-[.24em] uppercase text-ember font-semibold mb-3.5">From the workshop</p>
        <h2 className="font-serif font-semibold text-clamp-h2 leading-[1.05]">The gallery</h2>
      </div>
      <div style={{ columns: '4 240px', columnGap: '14px' }}>
        {IMGS.map(([src, alt]) => (
          <img key={src} src={src} alt={alt} className="w-full rounded-[10px] mb-3.5 block" />
        ))}
      </div>
    </section>
  );
}
