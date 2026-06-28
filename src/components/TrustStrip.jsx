import React from 'react';

const items = [
  'Hand-cut from reclaimed wood',
  'Warm LED & Edison lighting',
  'Shipped safely across India',
  'Custom sizes on request',
];

export default function TrustStrip() {
  return (
    <div className="bg-wood-200 border-b border-bark-500/8">
      <div className="max-w-[1240px] mx-auto px-6 py-[18px] flex flex-wrap gap-3.5 justify-center items-center text-sm text-bark-200 font-medium" style={{ gap: '14px 40px' }}>
        {items.map((item, i) => (
          <React.Fragment key={item}>
            {i > 0 && <span className="opacity-40">·</span>}
            <span className="flex items-center gap-2">
              <span className="text-ember text-lg">✦</span>
              {item}
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
