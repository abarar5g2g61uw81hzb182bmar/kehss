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
      <section className="pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">
            <div className="flex-1 text-center lg:text-left">
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] leading-[1.05] tracking-tightest mb-6">
                Kendrapara
                <br />
                Evening HSS
              </h1>
              <p className="text-white/45 text-base sm:text-lg leading-relaxed mb-9 max-w-md mx-auto lg:mx-0">
                Science · Commerce · Arts
                <br />
                Higher secondary education under CHSE Odisha.
              </p>
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand hover:bg-brand-light text-white font-semibold text-sm rounded-full transition-colors"
                >
                  Admissions 2026-27
                  <ArrowRight size={16} strokeWidth={2.5} />
                </Link>
                <Link
                  href="/academics"
                  className="inline-flex items-center gap-2 px-7 py-3.5 glass hover:bg-white/[0.08] text-white/70 font-medium text-sm rounded-full transition-colors"
                >
                  Streams
                </Link>
              </div>
            </div>

            <div className="flex-1 flex justify-center">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { value: "2001", label: "Established" },
              { value: "550+", label: "Students" },
              { value: "3", label: "Streams" },
              { value: "25+", label: "Years" },
            ].map((s) => (
              <div key={s.label} className="glass rounded-2xl py-7 text-center">
                <div className="font-display text-3xl sm:text-4xl tracking-tight">{s.value}</div>
                <div className="text-xs text-white/30 mt-1.5 tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOTICE BOARD */}
      <section className="py-16 sm:py-20 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display text-3xl sm:text-4xl tracking-tight">Notice Board</h2>
            <Link href="/admissions" className="hidden sm:flex items-center gap-1.5 text-sm text-brand hover:text-brand-light transition-colors font-medium">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="glass rounded-2xl overflow-hidden divide-y divide-white/[0.05]">
            {notices.map((n, i) => (
              <div key={i} className="flex items-start sm:items-center gap-4 px-5 sm:px-6 py-4 hover:bg-white/[0.03] transition-colors">
                <div className="w-9 h-9 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center shrink-0">
                  <Bell className="text-brand" size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white/85">{n.title}</p>
                  <p className="text-xs text-white/25 mt-1">{n.date}</p>
                </div>
                <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-[10px] font-medium bg-white/[0.05] text-white/35 shrink-0">
                  {n.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-16 sm:py-24 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="glass rounded-3xl aspect-[4/3] flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-14 h-14 mx-auto rounded-2xl glass-strong flex items-center justify-center mb-4">
                  <MapPin className="text-brand" size={22} />
                </div>
                <p className="font-display text-xl">Kajala Campus</p>
                <p className="text-white/30 text-sm mt-1">College Colony, Kendrapara</p>
              </div>
            </div>
            <div>
              <h2 className="font-display text-3xl sm:text-4xl tracking-tight mb-6">About the School</h2>
              <div className="space-y-4 text-white/45 text-[15px] leading-relaxed mb-8">
                <p>
                  Established in 2001, Kendrapara Evening Higher Secondary School has served students of Kendrapara district for over two decades.
                </p>
                <p>
                  A government-aided institution under the School & Mass Education Department, affiliated to CHSE Odisha for Class 11 and 12.
                </p>
                <p>
                  Located at Kajala, the school offers Science, Commerce and Arts streams in a focused academic environment.
                </p>
              </div>
              <Link href="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-light transition-colors">
                Read more <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STREAMS */}
      <section className="py-16 sm:py-24 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl tracking-tight">Streams</h2>
            <p className="text-white/35 text-sm mt-2">Class 11 & 12 · CHSE Odisha</p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                icon: FlaskConical,
                title: "Science",
                desc: "Physics, Chemistry, Mathematics with Information Technology. Pathway to engineering and technology.",
                subjects: ["Physics", "Chemistry", "Mathematics", "IT"],
              },
              {
                icon: Briefcase,
                title: "Commerce",
                desc: "Accountancy, Business Studies, Economics. Foundation for CA, CS, banking and business.",
                subjects: ["Accountancy", "Business Studies", "Economics", "Electives"],
              },
              {
                icon: Landmark,
                title: "Arts",
                desc: "Humanities and social sciences. Pathway to civil services, law, journalism and education.",
                subjects: ["History", "Political Science", "Economics", "Languages"],
              },
            ].map((stream) => (
              <div key={stream.title} className="glass rounded-2xl p-6 sm:p-7 hover:bg-white/[0.06] transition-colors">
                <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center mb-5">
                  <stream.icon className="text-brand" size={18} />
                </div>
                <h3 className="font-display text-2xl tracking-tight mb-2">{stream.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-5">{stream.desc}</p>
                <ul className="space-y-2">
                  {stream.subjects.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-[13px] text-white/50">
                      <CheckCircle2 size={12} className="text-brand shrink-0" /> {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="py-16 sm:py-24 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl tracking-tight">Facilities</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {[
              { icon: Library, title: "Library" },
              { icon: Microscope, title: "Science Labs" },
              { icon: Monitor, title: "Computer Lab" },
              { icon: Users, title: "Classrooms" },
              { icon: BookOpen, title: "Study Spaces" },
              { icon: MapPin, title: "Central Location" },
            ].map((f) => (
              <div key={f.title} className="glass rounded-2xl p-5 text-center hover:bg-white/[0.06] transition-colors">
                <div className="w-9 h-9 mx-auto rounded-lg bg-white/[0.05] flex items-center justify-center mb-3">
                  <f.icon className="text-brand" size={16} strokeWidth={1.75} />
                </div>
                <p className="text-sm font-medium text-white/70">{f.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSIONS */}
      <section className="py-16 sm:py-24 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="glass rounded-3xl p-8 sm:p-12">
            <h2 className="font-display text-3xl sm:text-4xl tracking-tight mb-3">Admissions 2026-27</h2>
            <p className="text-white/40 text-[15px] leading-relaxed max-w-xl mb-8">
              Through the SAMS Odisha portal. Select KEHSS and your preferred stream — Science, Commerce or Arts.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              {[
                { step: "01", title: "Eligibility" },
                { step: "02", title: "Apply on SAMS" },
                { step: "03", title: "Select KEHSS" },
                { step: "04", title: "Confirm" },
              ].map((s) => (
                <div key={s.step} className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.05]">
                  <div className="font-display text-xl text-brand mb-1">{s.step}</div>
                  <div className="text-sm text-white/60">{s.title}</div>
                </div>
              ))}
            </div>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand hover:bg-brand-light font-semibold text-sm rounded-full transition-colors"
            >
              Admission Guidelines
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* INFO */}
      <section className="py-16 sm:py-24 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight mb-8 text-center">Information</h2>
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
            ].map((item) => (
              <div key={item.label} className="glass rounded-xl px-5 py-4">
                <div className="text-[10px] text-white/25 uppercase tracking-[0.12em] mb-1">{item.label}</div>
                <div className="text-sm font-medium text-white/75">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-16 sm:py-24 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="glass rounded-3xl p-8 sm:p-12 text-center">
            <h2 className="font-display text-3xl sm:text-4xl tracking-tight mb-3">Contact</h2>
            <p className="text-white/35 text-[15px] max-w-sm mx-auto mb-8">
              Questions about admissions or the school? Reach the office.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-8 text-sm text-white/40">
              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-brand" /> Kajala, College Colony, Kendrapara
              </span>
              <span className="flex items-center gap-2">
                <Phone size={14} className="text-brand" /> 06727-233306
              </span>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand hover:bg-brand-light font-semibold text-sm rounded-full transition-colors"
            >
              Contact Us
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}