import Link from "next/link";
import {
  ArrowRight,
  FlaskConical,
  Landmark,
  Briefcase,
  MapPin,
  Phone,
  Bell,
  CheckCircle2,
  Library,
  Microscope,
  Monitor,
  Users,
  BookOpen,
} from "lucide-react";
import { HeroVisual } from "@/components/HeroVisual";
import { FadeIn } from "@/components/FadeIn";

const notices = [
  { date: "05 Dec 2026", title: "SAMS Admission Schedule 2026-27", tag: "Admissions" },
  { date: "28 Nov 2026", title: "Half-Yearly Examination Timetable Released", tag: "Exams" },
  { date: "15 Nov 2026", title: "Science Lab Practical Schedule – Class 12", tag: "Academics" },
  { date: "02 Nov 2026", title: "Parent-Teacher Meeting Notice", tag: "General" },
  { date: "20 Oct 2026", title: "Sports & Cultural Week Registration Open", tag: "Events" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative pt-16 pb-20 sm:pt-24 sm:pb-28 overflow-hidden bg-gradient-to-b from-brand-muted via-white to-white">
        <div className="absolute top-20 right-0 w-72 h-72 bg-brand/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">
            <div className="flex-1 text-center lg:text-left">
              <p className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-brand mb-5 hero-reveal">
                Kendrapara · CHSE Odisha
              </p>
              <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-[4.75rem] leading-[1.02] tracking-tightest text-neutral-900 mb-6 hero-reveal" style={{ animationDelay: "0.1s" }}>
                Kendrapara
                <br />
                <span className="text-brand">Evening HSS</span>
              </h1>
              <p className="text-neutral-500 text-base sm:text-lg leading-relaxed mb-9 max-w-md mx-auto lg:mx-0 hero-reveal" style={{ animationDelay: "0.22s" }}>
                <span className="font-semibold text-neutral-700">Science · Commerce · Arts</span>
                <br />
                Higher secondary education under CHSE Odisha.
              </p>
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start hero-reveal" style={{ animationDelay: "0.34s" }}>
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-brand hover:bg-brand-dark text-white font-bold text-sm rounded-full transition-all shadow-brand hover:shadow-lg hover:-translate-y-0.5"
                >
                  Admissions 2026-27
                  <ArrowRight size={16} strokeWidth={2.5} />
                </Link>
                <Link
                  href="/academics"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-neutral-50 text-neutral-800 font-semibold text-sm rounded-full transition-all border border-neutral-200 hover:-translate-y-0.5"
                >
                  View Streams
                </Link>
              </div>
            </div>

            <div className="flex-1 flex justify-center hero-reveal" style={{ animationDelay: "0.28s" }}>
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="pb-12 -mt-2">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { value: "2001", label: "Established" },
                { value: "550+", label: "Students" },
                { value: "3", label: "Streams" },
                { value: "25+", label: "Years" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-white rounded-2xl py-7 text-center border border-neutral-100 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-neutral-900">{s.value}</div>
                  <div className="text-xs text-neutral-400 mt-1.5 tracking-wide font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* NOTICE BOARD */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="flex items-end justify-between mb-8">
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-neutral-900">Notice Board</h2>
              <Link href="/admissions" className="hidden sm:flex items-center gap-1.5 text-sm text-brand hover:text-brand-dark transition-colors font-bold">
                View all <ArrowRight size={14} />
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="bg-white rounded-2xl border border-neutral-100 shadow-soft overflow-hidden divide-y divide-neutral-100">
              {notices.map((n, i) => (
                <div key={i} className="flex items-start sm:items-center gap-4 px-5 sm:px-6 py-4 hover:bg-brand-muted/60 transition-colors">
                  <div className="w-9 h-9 rounded-xl bg-brand-muted border border-brand/10 flex items-center justify-center shrink-0">
                    <Bell className="text-brand" size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-neutral-800">{n.title}</p>
                    <p className="text-xs text-neutral-400 mt-1">{n.date}</p>
                  </div>
                  <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-[10px] font-semibold bg-neutral-100 text-neutral-500 shrink-0">
                    {n.tag}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-16 sm:py-24 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="rounded-3xl aspect-[4/3] bg-white border border-neutral-100 shadow-card flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-muted border border-brand/10 flex items-center justify-center mb-4">
                    <MapPin className="text-brand" size={22} />
                  </div>
                  <p className="font-display font-bold text-xl text-neutral-900">Kajala Campus</p>
                  <p className="text-neutral-400 text-sm mt-1">College Colony, Kendrapara</p>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={120}>
              <div>
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-neutral-900 mb-6">About the School</h2>
                <div className="space-y-4 text-neutral-500 text-[15px] leading-relaxed mb-8">
                  <p>Established in 2001, Kendrapara Evening Higher Secondary School has served students of Kendrapara district for over two decades.</p>
                  <p>A government-aided institution under the School & Mass Education Department, affiliated to CHSE Odisha for Class 11 and 12.</p>
                  <p>Located at Kajala, the school offers Science, Commerce and Arts streams in a focused academic environment.</p>
                </div>
                <Link href="/about" className="inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-brand-dark transition-colors">
                  Read more <ArrowRight size={14} />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* STREAMS */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-neutral-900">Streams</h2>
              <p className="text-neutral-400 text-sm mt-2 font-medium">Class 11 & 12 · CHSE Odisha</p>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: FlaskConical, title: "Science", desc: "Physics, Chemistry, Mathematics with Information Technology. Pathway to engineering and technology.", subjects: ["Physics", "Chemistry", "Mathematics", "IT"] },
              { icon: Briefcase, title: "Commerce", desc: "Accountancy, Business Studies, Economics. Foundation for CA, CS, banking and business.", subjects: ["Accountancy", "Business Studies", "Economics", "Electives"] },
              { icon: Landmark, title: "Arts", desc: "Humanities and social sciences. Pathway to civil services, law, journalism and education.", subjects: ["History", "Political Science", "Economics", "Languages"] },
            ].map((stream, i) => (
              <FadeIn key={stream.title} delay={i * 100}>
                <div className="h-full bg-white rounded-2xl p-6 sm:p-7 border border-neutral-100 shadow-soft hover:shadow-lift hover:-translate-y-1.5 transition-all duration-300">
                  <div className="w-11 h-11 rounded-xl bg-brand-muted border border-brand/10 flex items-center justify-center mb-5">
                    <stream.icon className="text-brand" size={20} />
                  </div>
                  <h3 className="font-display font-bold text-2xl tracking-tight text-neutral-900 mb-2">{stream.title}</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed mb-5">{stream.desc}</p>
                  <ul className="space-y-2">
                    {stream.subjects.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-[13px] text-neutral-600 font-medium">
                        <CheckCircle2 size={13} className="text-brand shrink-0" /> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="py-16 sm:py-24 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-neutral-900">Facilities</h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {[
              { icon: Library, title: "Library" },
              { icon: Microscope, title: "Science Labs" },
              { icon: Monitor, title: "Computer Lab" },
              { icon: Users, title: "Classrooms" },
              { icon: BookOpen, title: "Study Spaces" },
              { icon: MapPin, title: "Central Location" },
            ].map((f, i) => (
              <FadeIn key={f.title} delay={i * 60}>
                <div className="bg-white rounded-2xl p-5 text-center border border-neutral-100 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-brand-muted flex items-center justify-center mb-3">
                    <f.icon className="text-brand" size={18} strokeWidth={1.75} />
                  </div>
                  <p className="text-sm font-semibold text-neutral-700">{f.title}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSIONS */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="rounded-3xl bg-brand p-8 sm:p-12 text-white relative overflow-hidden shadow-brand">
              <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
              <div className="relative">
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-3">Admissions 2026-27</h2>
                <p className="text-white/75 text-[15px] leading-relaxed max-w-xl mb-8">
                  Through the SAMS Odisha portal. Select KEHSS and your preferred stream — Science, Commerce or Arts.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                  {[
                    { step: "01", title: "Eligibility" },
                    { step: "02", title: "Apply on SAMS" },
                    { step: "03", title: "Select KEHSS" },
                    { step: "04", title: "Confirm" },
                  ].map((s) => (
                    <div key={s.step} className="bg-white/10 rounded-xl p-4 border border-white/10">
                      <div className="font-display font-bold text-xl mb-1">{s.step}</div>
                      <div className="text-sm text-white/80 font-medium">{s.title}</div>
                    </div>
                  ))}
                </div>
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand font-bold text-sm rounded-full hover:bg-neutral-50 transition-all hover:-translate-y-0.5"
                >
                  Admission Guidelines
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* INFO */}
      <section className="py-16 sm:py-20 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-neutral-900 mb-8 text-center">Information</h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { label: "Name", value: "Kendrapara Evening Higher Secondary School" },
              { label: "Established", value: "2001" },
              { label: "Management", value: "Government Aided · SME Dept" },
              { label: "Affiliation", value: "CHSE Odisha" },
              { label: "UDISE", value: "21101002188" },
              { label: "Streams", value: "Science · Commerce · Arts" },
              { label: "Classes", value: "11 & 12" },
              { label: "Type", value: "Co-educational · Evening" },
              { label: "Address", value: "Kajala, Ward No. 05, Kendrapara – 754211" },
              { label: "Phone", value: "06727-233306" },
            ].map((item, i) => (
              <FadeIn key={item.label} delay={i * 40}>
                <div className="bg-white rounded-xl px-5 py-4 border border-neutral-100 shadow-soft">
                  <div className="text-[10px] text-neutral-400 uppercase tracking-[0.12em] mb-1 font-semibold">{item.label}</div>
                  <div className="text-sm font-semibold text-neutral-800">{item.value}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="rounded-3xl bg-neutral-950 p-8 sm:p-12 text-center text-white">
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-3">Contact</h2>
              <p className="text-white/40 text-[15px] max-w-sm mx-auto mb-8">
                Questions about admissions or the school? Reach the office.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-8 text-sm text-white/50">
                <span className="flex items-center gap-2">
                  <MapPin size={14} className="text-brand-light" /> Kajala, College Colony, Kendrapara
                </span>
                <span className="flex items-center gap-2">
                  <Phone size={14} className="text-brand-light" /> 06727-233306
                </span>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-brand hover:bg-brand-light font-bold text-sm rounded-full transition-all hover:-translate-y-0.5 shadow-brand"
              >
                Contact Us
                <ArrowRight size={15} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
