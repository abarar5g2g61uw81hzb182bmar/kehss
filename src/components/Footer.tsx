import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-full bg-crimson flex items-center justify-center font-serif font-bold text-base">
                K
              </div>
              <div>
                <div className="font-serif font-bold text-[16px] tracking-tight">KEHSS</div>
                <div className="text-[11px] text-white/40 tracking-wide">Est. 2001</div>
              </div>
            </div>
            <p className="text-white/45 text-[13.5px] leading-relaxed max-w-sm">
              Kendrapara Evening Higher Secondary School — quality education in
              Science (PCM + IT) and Arts streams under CHSE Odisha.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-3">
            <h3 className="text-[12px] uppercase tracking-[0.12em] text-white/40 font-semibold mb-4">
              Navigate
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {["About", "Academics", "Admissions", "Facilities", "Contact"].map(
                (label) => (
                  <li key={label}>
                    <Link
                      href={`/${label.toLowerCase()}`}
                      className="text-white/55 hover:text-white transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-[12px] uppercase tracking-[0.12em] text-white/40 font-semibold mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-[13.5px] text-white/55 leading-relaxed">
              <li>
                At Kajala, Ward No. 05
                <br />
                College Colony, Kendrapara
                <br />
                Odisha – 754211
              </li>
              <li>06727-233306</li>
              <li className="font-mono text-[12.5px] text-white/40">UDISE 21101002188</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/8 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-[12.5px] text-white/30">
          <span>© {new Date().getFullYear()} Kendrapara Evening Higher Secondary School</span>
          <span>All rights reserved</span>
        </div>
      </div>
    </footer>
  );
}