import { MapPin, Calendar, Users, Building2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";

export default function AboutPage() {
  return (
    <div>
      <section className="pt-14 sm:pt-20 pb-10 bg-gradient-to-b from-red-50/60 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <h1 className="font-display text-4xl sm:text-5xl tracking-tight text-neutral-900 mb-4">About KEHSS</h1>
            <p className="text-neutral-500 text-base sm:text-lg max-w-xl leading-relaxed">
              Government-aided higher secondary school in Kendrapara since 2001.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-7 space-y-10">
              <FadeIn>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl tracking-tight text-neutral-900 mb-4">Our Story</h2>
                  <div className="space-y-4 text-neutral-500 text-[15px] leading-relaxed">
                    <p>Established in 2001, Kendrapara Evening Higher Secondary School has served students across Kendrapara district for over two decades.</p>
                    <p>As a government-aided institution under the School & Mass Education Department, Government of Odisha, we are affiliated to CHSE Odisha for Class 11 and 12.</p>
                    <p>Located at Kajala (College Colony), the school offers Science, Commerce and Arts streams in a supportive academic environment.</p>
                  </div>
                </div>
              </FadeIn>
              <FadeIn delay={100}>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl tracking-tight text-neutral-900 mb-5">Vision & Mission</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-red-50 rounded-2xl p-5 border border-red-100">
                      <h3 className="font-semibold text-brand mb-2 text-sm">Vision</h3>
                      <p className="text-neutral-600 text-sm leading-relaxed">To nurture responsible, skilled and confident young citizens through quality higher secondary education.</p>
                    </div>
                    <div className="bg-red-50 rounded-2xl p-5 border border-red-100">
                      <h3 className="font-semibold text-brand mb-2 text-sm">Mission</h3>
                      <p className="text-neutral-600 text-sm leading-relaxed">To provide accessible, affordable and holistic education that prepares students for higher studies and meaningful careers.</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <FadeIn delay={80}>
                <div className="bg-white rounded-2xl border border-neutral-100 shadow-soft p-6 space-y-5">
                  <h3 className="font-display text-xl tracking-tight text-neutral-900">Quick Facts</h3>
                  {[
                    { icon: Calendar, label: "Established", value: "2001" },
                    { icon: Building2, label: "Management", value: "Government Aided (SME Dept)" },
                    { icon: Users, label: "Type", value: "Co-educational · Evening" },
                    { icon: MapPin, label: "Location", value: "Kajala, Ward No. 05\nKendrapara, Odisha – 754211" },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-3">
                      <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
                        <item.icon className="text-brand" size={16} strokeWidth={1.75} />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-neutral-800">{item.label}</div>
                        <div className="text-sm text-neutral-500 whitespace-pre-line">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
              <FadeIn delay={140}>
                <div className="bg-brand rounded-2xl p-5 text-white">
                  <div className="text-[11px] uppercase tracking-wider text-white/70 mb-1">UDISE</div>
                  <div className="font-mono text-lg font-semibold">21101002188</div>
                </div>
              </FadeIn>
              <FadeIn delay={180}>
                <Link href="/admissions" className="flex items-center justify-center gap-2 w-full py-3 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-sm rounded-full transition-colors">
                  Admissions Info <ArrowRight size={15} />
                </Link>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
