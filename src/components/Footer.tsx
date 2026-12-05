import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-crimson flex items-center justify-center font-serif font-bold text-lg">
                K
              </div>
              <div>
                <div className="font-serif font-bold text-lg">KEHSS</div>
                <div className="text-xs text-gray-400">Est. 2001</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Kendrapara Evening Higher Secondary School — providing quality
              education in Science (PCM + IT) and Arts streams under CHSE Odisha.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/academics" className="text-gray-400 hover:text-white transition-colors">
                  Academics
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="text-gray-400 hover:text-white transition-colors">
                  Admissions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                At Kajala, Ward No. 05
                <br />
                College Colony, Kendrapara
                <br />
                Odisha – 754211
              </li>
              <li>Phone: 06727-233306</li>
              <li>UDISE: 21101002188</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Kendrapara Evening Higher Secondary School.
          All rights reserved.
        </div>
      </div>
    </footer>
  );
}