import { MapPin, Calendar, Users, Building2 } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-brand/15 blur-[100px]" />
      </div>

      <section className="pt-14 sm:pt-20 pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            About KEHSS
          </h1>
          <p className="text-white/45 text-base sm:text-lg max-w-xl leading-relaxed">
            Government-aided higher secondary school in Kendrapara since 2001.
          </p>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold mb-4">Our Story</h2>
                <div className="space-y-4 text-white/50 text-[15px] leading-relaxed">
                  <p>
                    Established in 2001, Kendrapara Evening Higher Secondary School has served
                    students across Kendrapara district for over two decades.
                  </p>
                  <p>
                    As a government-aided institution under the School & Mass Education Department,
                    Government of Odisha, we are affiliated to the Council of Higher Secondary
                    Education (CHSE), Odisha for Class 11 and 12.
                  </p>
                  <p>
                    Located at Kajala (College Colony), the school offers Science, Commerce and Arts
                    streams in a supportive academic environment.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-bold mb-5">Vision & Mission</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="glass-card rounded-2xl p-5">
                    <h3 className="font-semibold text-brand mb-2 text-sm">Vision</h3>
                    <p className="text-white/45 text-sm leading-relaxed">
                      To nurture responsible, skilled and confident young citizens through quality
                      higher secondary education.
                    </p>
                  </div>
                  <div className="glass-card rounded-2xl p-5">
                    <h3 className="font-semibold text-brand mb-2 text-sm">Mission</h3>
                    <p className="text-white/45 text-sm leading-relaxed">
                      To provide accessible, affordable and holistic education that prepares students
                      for higher studies and meaningful careers.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="glass-card rounded-2xl p-6 space-y-5">
                <h3 className="font-bold text-lg">Quick Facts</h3>
                {[
                  { icon: Calendar, label: "Established", value: "2001" },
                  { icon: Building2, label: "Management", value: "Government Aided (SME Dept)" },
                  { icon: Users, label: "Type", value: "Co-educational · Evening" },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: "Kajala, Ward No. 05\nKendrapara, Odisha – 754211",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center shrink-0">
                      <item.icon className="text-brand" size={16} strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="text-sm font-medium">{item.label}</div>
                      <div className="text-sm text-white/40 whitespace-pre-line">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="glass-card rounded-2xl p-5">
                <div className="text-[11px] uppercase tracking-wider text-white/30 mb-1">UDISE</div>
                <div className="font-mono text-lg font-semibold">21101002188</div>
              </div>

              <Link
                href="/admissions"
                className="flex items-center justify-center gap-2 w-full py-3 bg-brand hover:bg-brand-light font-semibold text-sm rounded-full transition-colors"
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