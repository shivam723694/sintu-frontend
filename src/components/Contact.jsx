import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="bg-ember text-wood-50">
      <div className="max-w-[1240px] mx-auto px-6 py-[70px] flex flex-wrap gap-11 justify-between items-center">
        <div className="flex-[1_1_360px] min-w-[300px]">
          <h2 className="font-serif font-semibold text-clamp-h2-sm leading-[1.08] mb-3.5">Have a question or a custom idea?</h2>
          <p className="text-[16.5px] leading-[1.6] text-[#FBE4CF] mb-6 max-w-[460px]">
            Message us on WhatsApp with your idea or a reference photo — we usually reply the same day.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a href="https://wa.me/910000000000" className="bg-bark-700 text-[#F6E9D2] no-underline px-6 py-3.5 rounded-[7px] font-semibold text-[15px] hover:bg-bark-600 transition-colors">
              WhatsApp us
            </a>
            <a href="mailto:hello@woodencraftdecoration.in" className="bg-wood-50/16 text-wood-50 no-underline px-6 py-3.5 rounded-[7px] font-semibold text-[15px] border border-wood-50/40 hover:bg-wood-50/26 transition-colors">
              Email us
            </a>
          </div>
        </div>

        <div className="flex-none text-[15px] leading-[2] text-[#FBE4CF]">
          <div className="font-bold text-white mb-1.5 tracking-[.04em]">Reach us</div>
          <div>📞 +91 00000 00000</div>
          <div>✉ hello@woodencraftdecoration.in</div>
          <div>📷 @woodencraftdecoration</div>
          <div>📍 Handmade in India</div>
        </div>
      </div>
    </section>
  );
}
