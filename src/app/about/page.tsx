import { MapPin, Calendar, Users, Building2 } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-brand-soft via-white to-brand-muted py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-0.5 bg-brand rounded-full" />
            <span className="text-brand font-semibold text-sm">About</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal tracking-tight mb-4">
            About KEHSS
          </h1>
          <p className="text-gray-600 text-base sm:text-lg max-w-xl leading-relaxed">
            A government-aided institution committed to quality education since 2001.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-4">Our Story</h2>
                <div className="space-y-4 text-gray-600 leading-relaxed text-[15px]">
                  <p>
                    Established in <strong className="text-charcoal">2001</strong>, Kendrapara Evening
                    Higher Secondary School has been serving students in Kendrapara district for over
                    two decades.
                  </p>
                  <p>
                    As a <strong className="text-charcoal">Government Aided</strong> institution under
                    the School & Mass Education Department, Government of Odisha, we are affiliated
                    to the Council of Higher Secondary Education (CHSE), Odisha.
                  </p>
                  <p>
                    Located at Kajala (College Colony) in the heart of Kendrapara town, we offer
                    Science (PCM + Information Technology) and Arts streams for Class 11 & 12.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-5">Vision & Mission</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-brand-soft rounded-2xl p-5 border border-brand/10">
                    <h3 className="font-semibold text-brand mb-2">Vision</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      To nurture responsible, skilled, and confident young citizens through quality
                      higher secondary education.
                    </p>
                  </div>
                  <div className="bg-brand-soft rounded-2xl p-5 border border-brand/10">
                    <h3 className="font-semibold text-brand mb-2">Mission</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      To provide accessible, affordable, and holistic education that prepares students
                      for higher studies and meaningful careers.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6 space-y-5">
                <h3 className="font-bold text-lg text-charcoal">Quick Facts</h3>
                {[
                  { icon: Calendar, label: "Established", value: "2001" },
                  { icon: Building2, label: "Management", value: "Government Aided (SME Dept)" },
                  { icon: Users, label: "Type", value: "Co-educational · Urban" },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: "Kajala, Ward No. 05\nKendrapara, Odisha – 754211",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex gap-3">
                    <div className="w-9 h-9 rounded-full bg-brand/10 flex items-center justify-center shrink-0">
                      <item.icon className="text-brand" size={16} strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-charcoal">{item.label}</div>
                      <div className="text-sm text-gray-500 whitespace-pre-line">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-brand rounded-2xl p-5 text-white">
                <div className="text-xs uppercase tracking-wider font-semibold text-white/70 mb-1">
                  UDISE Code
                </div>
                <div className="font-mono text-lg font-bold">21101002188</div>
              </div>

              <Link
                href="/admissions"
                className="flex items-center justify-center gap-2 w-full py-3 bg-charcoal hover:bg-gray-800 text-white font-semibold text-sm rounded-full transition-colors"
              >
                Admissions Info
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}