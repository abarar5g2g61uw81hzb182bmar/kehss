import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-ivory">
      <section className="bg-charcoal text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Get in touch with Kendrapara Evening Higher Secondary School.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 space-y-6">
                <div className="flex gap-4">
                  <div className="w-11 h-11 rounded-xl bg-crimson/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-crimson" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Address</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      At Kajala, Ward No. 05
                      <br />
                      College Colony, Kendrapara
                      <br />
                      Odisha – 754211, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-11 h-11 rounded-xl bg-crimson/10 flex items-center justify-center shrink-0">
                    <Phone className="text-crimson" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <p className="text-gray-600 text-sm">06727-233306</p>
                    <p className="text-gray-600 text-sm">070779 08633</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-11 h-11 rounded-xl bg-crimson/10 flex items-center justify-center shrink-0">
                    <Clock className="text-crimson" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Office Hours</h3>
                    <p className="text-gray-600 text-sm">
                      Monday – Saturday
                      <br />
                      (As per school schedule)
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-crimson/5 rounded-2xl border border-crimson/10 p-6">
                <h3 className="font-semibold mb-2">Official Identifiers</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">UDISE Code</span>
                    <span className="font-mono font-medium">21101002188</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Affiliation</span>
                    <span className="font-medium">CHSE Odisha</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden min-h-[320px] flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="mx-auto text-crimson mb-3" size={40} />
                <h3 className="font-semibold mb-2">Location</h3>
                <p className="text-gray-500 text-sm mb-4">
                  Kajala, Kendrapara, Odisha
                </p>
                <a
                  href="https://www.google.com/maps?q=20.5162,86.3931"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-crimson text-white text-sm font-medium rounded-lg hover:bg-crimson-dark transition-colors"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}