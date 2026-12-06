import { MapPin, Calendar, Users, Building2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-ivory">
      {/* Header */}
      <section className="bg-charcoal text-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <p className="text-[12px] uppercase tracking-[0.16em] text-crimson-light font-semibold mb-4">
            About
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-5">
            About KEHSS
          </h1>
          <p className="text-white/55 text-lg max-w-xl leading-relaxed font-light">
            A government-aided institution committed to quality education since 2001.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7 space-y-12">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight mb-5">
                  Our Story
                </h2>
                <div className="space-y-4 text-stone-600 leading-relaxed text-[15.5px]">
                  <p>
                    Established in <strong className="text-charcoal">2001</strong>, Kendrapara Evening
                    Higher Secondary School has been serving the educational needs of students in
                    Kendrapara district for over two decades.
                  </p>
                  <p>
                    As a <strong className="text-charcoal">Government Aided</strong> institution under
                    the School & Mass Education Department, Government of Odisha, we are affiliated
                    to the Council of Higher Secondary Education (CHSE), Odisha.
                  </p>
                  <p>
                    Located in the heart of Kendrapara town at Kajala (College Colony), the school
                    provides a supportive environment for students pursuing Science (PCM +
                    Information Technology) and Arts streams.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight mb-6">
                  Vision & Mission
                </h2>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="bg-white p-6 rounded-xl border border-stone-200">
                    <h3 className="font-semibold text-[15px] mb-2 text-crimson">Vision</h3>
                    <p className="text-stone-500 text-[13.5px] leading-relaxed">
                      To nurture responsible, skilled, and confident young citizens who contribute
                      positively to society through quality higher secondary education.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-stone-200">
                    <h3 className="font-semibold text-[15px] mb-2 text-crimson">Mission</h3>
                    <p className="text-stone-500 text-[13.5px] leading-relaxed">
                      To provide accessible, affordable, and holistic education that prepares
                      students for higher studies and meaningful careers.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white rounded-2xl border border-stone-200 p-7 space-y-6">
                <h3 className="font-serif font-bold text-lg tracking-tight">Quick Facts</h3>

                {[
                  { icon: Calendar, label: "Established", value: "2001" },
                  {
                    icon: Building2,
                    label: "Management",
                    value: "Government Aided (SME Dept)",
                  },
                  { icon: Users, label: "Type", value: "Co-educational · Urban" },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: "Kajala, Ward No. 05\nKendrapara, Odisha – 754211",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex gap-3.5">
                    <item.icon className="text-crimson shrink-0 mt-0.5" size={18} strokeWidth={1.75} />
                    <div>
                      <div className="text-[13px] font-medium text-charcoal">{item.label}</div>
                      <div className="text-stone-500 text-[13px] whitespace-pre-line leading-relaxed">
                        {item.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-crimson/[0.04] rounded-2xl p-6 border border-crimson/10">
                <div className="text-[11px] uppercase tracking-[0.12em] font-semibold text-crimson mb-1.5">
                  UDISE Code
                </div>
                <div className="font-mono text-lg font-semibold text-charcoal tracking-wide">
                  21101002188
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}