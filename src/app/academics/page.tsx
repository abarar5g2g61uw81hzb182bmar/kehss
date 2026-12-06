import { BookOpen, FlaskConical, Landmark, Briefcase, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";

export default function AcademicsPage() {
  return (
    <div>
      <section className="pt-14 sm:pt-20 pb-10 bg-gradient-to-b from-red-50/60 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <h1 className="font-display text-4xl sm:text-5xl tracking-tight text-neutral-900 mb-4">Academic Programs</h1>
            <p className="text-neutral-500 text-base sm:text-lg max-w-xl leading-relaxed">
              Class 11 & 12 — Science, Commerce and Arts under CHSE Odisha.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          {[
            {
              icon: FlaskConical,
              title: "Science",
              sub: "PCM + Information Technology",
              desc: "For students aiming at Engineering, Technology, Research and related fields. Core subjects with modern IT skills.",
              subjects: ["Physics", "Chemistry", "Mathematics", "Information Technology"],
            },
            {
              icon: Briefcase,
              title: "Commerce",
              sub: "Business · Accounts · Economics",
              desc: "Foundation for careers in Accountancy, Business, Banking, CA, CS and finance.",
              subjects: ["Accountancy", "Business Studies", "Economics", "Electives (CHSE)"],
            },
            {
              icon: Landmark,
              title: "Arts",
              sub: "Humanities & Social Sciences",
              desc: "Builds critical thinking and communication skills. Pathway to Civil Services, Law, Journalism and Education.",
              subjects: null,
              note: "History, Political Science, Economics, Odia, English and other CHSE electives.",
            },
          ].map((stream, i) => (
            <FadeIn key={stream.title} delay={i * 80}>
              <div className="bg-white rounded-2xl border border-neutral-100 shadow-soft p-6 sm:p-8 hover:shadow-card transition-shadow">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center">
                    <stream.icon className="text-brand" size={20} />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl tracking-tight text-neutral-900">{stream.title}</h2>
                    <p className="text-sm text-neutral-400">{stream.sub}</p>
                  </div>
                </div>
                <p className="text-neutral-500 text-sm leading-relaxed mb-5 max-w-3xl">{stream.desc}</p>
                {stream.subjects ? (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {stream.subjects.map((s) => (
                      <div key={s} className="bg-neutral-50 rounded-xl px-4 py-3 border border-neutral-100 text-sm font-medium text-neutral-700 flex items-center gap-2">
                        <CheckCircle2 size={13} className="text-brand shrink-0" /> {s}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-start gap-3 bg-neutral-50 rounded-xl p-4 border border-neutral-100">
                    <BookOpen className="text-brand shrink-0 mt-0.5" size={18} />
                    <div>
                      <div className="font-semibold text-sm text-neutral-800 mb-1">Core Focus</div>
                      <div className="text-sm text-neutral-500">{stream.note}</div>
                    </div>
                  </div>
                )}
              </div>
            </FadeIn>
          ))}

          <FadeIn delay={240}>
            <div className="text-center pt-4">
              <Link href="/admissions" className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-dark text-white font-semibold text-sm rounded-full transition-all hover:-translate-y-0.5 shadow-sm">
                Apply for Admissions <ArrowRight size={15} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
