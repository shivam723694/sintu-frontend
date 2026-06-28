import React from 'react';

export default function Footer() {
  const shopLinks = [
    ['Wall Clocks', '/shop/wall-clocks'],
    ['Lamps & Lanterns', '/shop/lamps-lanterns'],
    ['String Lights', '/shop/string-lights'],
    ['Custom Orders', '/custom-order'],
  ];
  const companyLinks = [
    ['Our Story', '/our-story'],
    ['Reviews', '/reviews'],
    ['Gallery', '/gallery'],
    ['Delivery & Care', '/delivery'],
    ['Contact', '/contact'],
  ];

  return (
    <footer className="bg-bark-800 text-wood-50">
      <div className="max-w-[1240px] mx-auto px-6 pt-[54px] pb-7 flex flex-wrap gap-10 justify-between">
        <div className="max-w-[300px]">
          <div className="flex items-center gap-2.5 mb-3.5">
            <span className="w-3.5 h-3.5 bg-ember inline-block rotate-45" />
            <span className="font-serif font-bold text-xl text-[#F6E9D2]">Wooden Craft Decoration</span>
          </div>
          <p className="text-sm leading-[1.6] m-0">Handmade reclaimed-wood clocks, lamps and lights — lit one piece at a time and shipped across India.</p>
        </div>

        <div className="flex gap-[54px] flex-wrap">
          <div>
            <div className="text-[#E8D3B0] font-semibold text-sm mb-3.5 tracking-[.04em]">Shop</div>
            <div className="grid gap-2 text-sm">
              {shopLinks.map(([label, href]) => (
                <a key={label} href={href} className="text-wood-50 no-underline hover:text-[#E8D3B0] transition-colors">{label}</a>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[#E8D3B0] font-semibold text-sm mb-3.5 tracking-[.04em]">Company</div>
            <div className="grid gap-2 text-sm">
              {companyLinks.map(([label, href]) => (
                <a key={label} href={href} className="text-wood-50 no-underline hover:text-[#E8D3B0] transition-colors">{label}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/7 px-6 py-4 text-center text-[13px] text-bark-100">
        © 2026 Wooden Craft Decoration · Handmade in India with warmth
      </div>
    </footer>
  );
}
