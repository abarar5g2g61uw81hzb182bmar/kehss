import { BookOpen, Code, FlaskConical, Landmark } from "lucide-react";

export default function AcademicsPage() {
  return (
    <div className="bg-ivory">
      <section className="bg-charcoal text-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <p className="text-[12px] uppercase tracking-[0.16em] text-crimson-light font-semibold mb-4">
            Academics
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-5">
            Academic Programs
          </h1>
          <p className="text-white/55 text-lg max-w-xl leading-relaxed font-light">
            Class 11 & 12 under CHSE Odisha — Science (PCM + IT) and Arts streams.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
          {/* Science */}
          <div>
            <div className="flex items-center gap-3.5 mb-7">
              <div className="w-11 h-11 rounded-xl bg-crimson/8 flex items-center justify-center">
                <FlaskConical className="text-crimson" size={20} strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight">
                  Science Stream
                </h2>
                <p className="text-stone-500 text-[13.5px] mt-0.5">
                  Physics · Chemistry · Mathematics + Information Technology
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
              <div className="p-7 md:p-9">
                <p className="text-stone-600 leading-relaxed mb-8 text-[15px] max-w-3xl">
                  Designed for students aspiring for careers in Engineering, Technology, Research,
                  and related fields. With a strong emphasis on core subjects and modern IT skills,
                  students receive a balanced foundation for higher studies.
                </p>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { title: "Physics", desc: "Mechanics, Optics, Modern Physics & more" },
                    { title: "Chemistry", desc: "Physical, Organic & Inorganic Chemistry" },
                    { title: "Mathematics", desc: "Algebra, Calculus, Coordinate Geometry" },
                  ].map((s) => (
                    <div key={s.title} className="bg-stone-50 rounded-xl p-5 border border-stone-100">
                      <div className="font-semibold text-[14px] text-charcoal mb-1">{s.title}</div>
                      <div className="text-[12.5px] text-stone-500 leading-relaxed">{s.desc}</div>
                    </div>
                  ))}
                  <div className="bg-crimson/[0.04] rounded-xl p-5 border border-crimson/10">
                    <div className="font-semibold text-[14px] text-crimson flex items-center gap-1.5 mb-1">
                      <Code size={14} strokeWidth={2} /> Information Technology
                    </div>
                    <div className="text-[12.5px] text-stone-500 leading-relaxed">
                      Programming, Digital literacy & practical skills
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Arts */}
          <div>
            <div className="flex items-center gap-3.5 mb-7">
              <div className="w-11 h-11 rounded-xl bg-crimson/8 flex items-center justify-center">
                <Landmark className="text-crimson" size={20} strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight">
                  Arts Stream
                </h2>
                <p className="text-stone-500 text-[13.5px] mt-0.5">Humanities & Social Sciences</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
              <div className="p-7 md:p-9">
                <p className="text-stone-600 leading-relaxed mb-6 text-[15px] max-w-3xl">
                  Builds critical thinking, communication, and analytical skills. Prepares students
                  for careers in Civil Services, Law, Journalism, Education, Social Work, and higher
                  studies in Humanities.
                </p>

                <div className="flex items-start gap-3.5 bg-stone-50 rounded-xl p-5 border border-stone-100">
                  <BookOpen className="text-crimson shrink-0 mt-0.5" size={18} strokeWidth={1.75} />
                  <div>
                    <div className="font-semibold text-[14px] text-charcoal mb-1">Core Focus Areas</div>
                    <div className="text-[13px] text-stone-500 leading-relaxed">
                      History, Political Science, Economics, Odia, English, and other elective
                      subjects as per CHSE curriculum.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}