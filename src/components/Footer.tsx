import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-black/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand/90 flex items-center justify-center font-bold text-xs">
                K
              </div>
              <span className="font-semibold text-sm">KEHSS</span>
            </div>
            <p className="text-white/40 text-[13px] leading-relaxed max-w-xs">
              Kendrapara Evening Higher Secondary School — Science, Commerce &
              Arts under CHSE Odisha.
            </p>
          </div>

          <div>
            <h3 className="text-[11px] uppercase tracking-[0.14em] text-white/30 font-semibold mb-4">
              Navigate
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              {["About", "Academics", "Admissions", "Facilities", "Contact"].map(
                (label) => (
                  <li key={label}>
                    <Link
                      href={`/${label.toLowerCase()}`}
                      className="text-white/45 hover:text-white transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] uppercase tracking-[0.14em] text-white/30 font-semibold mb-4">
              Contact
            </h3>
            <ul className="space-y-2 text-[13px] text-white/45 leading-relaxed">
              <li>
                Kajala, Ward No. 05
                <br />
                College Colony, Kendrapara
                <br />
                Odisha – 754211
              </li>
              <li className="pt-1">06727-233306</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-[12px] text-white/25">
          <span>© {new Date().getFullYear()} KEHSS</span>
          <span>UDISE 21101002188</span>
        </div>
      </div>
    </footer>
  );
}