import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

export default function ContactPage() {
  return (
    <div>
      <section className="pt-14 sm:pt-20 pb-10 bg-gradient-to-b from-red-50/60 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <h1 className="font-display text-4xl sm:text-5xl tracking-tight text-neutral-900 mb-4">Contact</h1>
            <p className="text-neutral-500 text-base sm:text-lg max-w-xl leading-relaxed">
              Reach the school office for admissions and general queries.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <FadeIn>
              <div className="space-y-4">
                {[
                  { icon: MapPin, label: "Address", value: "Kajala, Ward No. 05\nCollege Colony, Kendrapara\nOdisha – 754211" },
                  { icon: Phone, label: "Phone", value: "06727-233306" },
                  { icon: Clock, label: "Office Hours", value: "As per school schedule\nContact office for timings" },
                  { icon: Mail, label: "UDISE", value: "21101002188" },
                ].map((item) => (
                  <div key={item.label} className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-soft flex gap-4">
                    <div className="w-11 h-11 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center shrink-0">
                      <item.icon className="text-brand" size={18} />
                    </div>
                    <div>
                      <div className="text-xs text-neutral-400 uppercase tracking-wide mb-1">{item.label}</div>
                      <div className="text-sm font-medium text-neutral-800 whitespace-pre-line">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <div className="bg-neutral-950 rounded-3xl p-8 sm:p-10 text-white h-full flex flex-col justify-center">
                <h2 className="font-display text-2xl sm:text-3xl tracking-tight mb-3">Visit the campus</h2>
                <p className="text-white/50 text-[15px] leading-relaxed mb-6">
                  Kajala is in the College Colony area of Kendrapara town. For admission-related visits, bring required documents and SAMS intimation if available.
                </p>
                <div className="text-sm text-white/40">
                  Kendrapara Evening Higher Secondary School
                  <br />
                  Government Aided · CHSE Odisha
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
