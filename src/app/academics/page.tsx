import { BookOpen, Code, FlaskConical, Landmark } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AcademicsPage() {
  return (
    <div className="bg-white">
      <section className="bg-gradient-to-br from-brand-soft via-white to-brand-muted py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-0.5 bg-brand rounded-full" />
            <span className="text-brand font-semibold text-sm">Academics</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal tracking-tight mb-4">
            Academic Programs
          </h1>
          <p className="text-gray-600 text-base sm:text-lg max-w-xl leading-relaxed">
            Class 11 & 12 under CHSE Odisha — Science (PCM + IT) and Arts streams.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Science */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full bg-brand/10 flex items-center justify-center">
                <FlaskConical className="text-brand" size={20} strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-charcoal">Science Stream</h2>
                <p className="text-sm text-gray-500">Physics · Chemistry · Mathematics + IT</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6 sm:p-8">
              <p className="text-gray-600 text-[15px] leading-relaxed mb-6 max-w-3xl">
                Designed for students aspiring for Engineering, Technology, Research and related
                fields. Strong core subjects with modern IT skills for a balanced foundation.
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { title: "Physics", desc: "Mechanics, Optics, Modern Physics" },
                  { title: "Chemistry", desc: "Physical, Organic & Inorganic" },
                  { title: "Mathematics", desc: "Algebra, Calculus, Geometry" },
                ].map((s) => (
                  <div key={s.title} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <div className="font-semibold text-sm text-charcoal mb-0.5">{s.title}</div>
                    <div className="text-xs text-gray-500">{s.desc}</div>
                  </div>
                ))}
                <div className="bg-brand-soft rounded-xl p-4 border border-brand/15">
                  <div className="font-semibold text-sm text-brand flex items-center gap-1.5 mb-0.5">
                    <Code size={13} /> Information Technology
                  </div>
                  <div className="text-xs text-gray-500">Programming & digital skills</div>
                </div>
              </div>
            </div>
          </div>

          {/* Arts */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full bg-brand/10 flex items-center justify-center">
                <Landmark className="text-brand" size={20} strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-charcoal">Arts Stream</h2>
                <p className="text-sm text-gray-500">Humanities & Social Sciences</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6 sm:p-8">
              <p className="text-gray-600 text-[15px] leading-relaxed mb-5 max-w-3xl">
                Builds critical thinking, communication and analytical skills. Pathway to Civil
                Services, Law, Journalism, Education and higher studies in Humanities.
              </p>
              <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-4 border border-gray-100">
                <BookOpen className="text-brand shrink-0 mt-0.5" size={18} strokeWidth={1.75} />
                <div>
                  <div className="font-semibold text-sm text-charcoal mb-0.5">Core Focus Areas</div>
                  <div className="text-sm text-gray-500">
                    History, Political Science, Economics, Odia, English and other CHSE electives.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center pt-2">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-dark text-white font-semibold text-sm rounded-full transition-colors shadow-soft"
            >
              Apply for Admissions
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}