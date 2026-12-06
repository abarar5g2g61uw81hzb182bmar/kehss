import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, Users, School, ClipboardList } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

export default function AdmissionsPage() {
  return (
    <div>
      <section className="pt-14 sm:pt-20 pb-10 bg-gradient-to-b from-red-50/60 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <h1 className="font-display text-4xl sm:text-5xl tracking-tight text-neutral-900 mb-4">Admissions</h1>
            <p className="text-neutral-500 text-base sm:text-lg max-w-xl leading-relaxed">
              Class 11 & 12 admissions through SAMS Odisha — Science, Commerce and Arts.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <FadeIn>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { step: "01", title: "Check Eligibility", desc: "Passed Class 10 from a recognised board. Meet subject requirements for your stream.", icon: ClipboardList },
                { step: "02", title: "Apply on SAMS", desc: "Fill the Common Application Form (CAF) on the SAMS Odisha portal.", icon: FileText },
                { step: "03", title: "Select KEHSS", desc: "Choose Kendrapara Evening HSS and Science, Commerce or Arts.", icon: School },
                { step: "04", title: "Confirm", desc: "After selection, report to school with documents and complete formalities.", icon: Users },
              ].map((s) => (
                <div key={s.step} className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                  <div className="font-display text-2xl text-brand mb-3">{s.step}</div>
                  <h3 className="font-semibold text-neutral-900 mb-2">{s.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="bg-white rounded-2xl border border-neutral-100 shadow-soft p-6 sm:p-8">
              <h2 className="font-display text-2xl tracking-tight text-neutral-900 mb-5">Documents Required</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {[
                  "Class 10 mark sheet & certificate",
                  "Transfer certificate / SLC",
                  "Character certificate",
                  "Passport-size photographs",
                  "Aadhaar card (student)",
                  "Caste / income certificate if applicable",
                  "SAMS intimation letter",
                  "Migration certificate (if other board)",
                ].map((d) => (
                  <li key={d} className="flex items-center gap-2 text-sm text-neutral-600">
                    <CheckCircle2 size={14} className="text-brand shrink-0" /> {d}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="rounded-3xl bg-brand p-8 sm:p-10 text-white text-center">
              <h2 className="font-display text-2xl sm:text-3xl tracking-tight mb-3">Session 2026-27</h2>
              <p className="text-white/75 text-[15px] max-w-lg mx-auto mb-6">
                Follow official SAMS Odisha notifications for exact dates. For school-level queries, contact the office.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-brand font-semibold text-sm rounded-full hover:bg-neutral-50 transition-all">
                  Contact Office <ArrowRight size={15} />
                </Link>
                <a href="https://samsodisha.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-white/15 hover:bg-white/25 text-white font-semibold text-sm rounded-full border border-white/20 transition-all">
                  SAMS Portal
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
