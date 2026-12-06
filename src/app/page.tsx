import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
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
  Calendar,
} from "lucide-react";

const notices = [
  {
    date: "05 Dec 2026",
    title: "SAMS Admission Schedule 2026-27",
    tag: "Admissions",
  },
  {
    date: "28 Nov 2026",
    title: "Half-Yearly Examination Timetable Released",
    tag: "Exams",
  },
  {
    date: "15 Nov 2026",
    title: "Science Lab Practical Schedule – Class 12",
    tag: "Academics",
  },
  {
    date: "02 Nov 2026",
    title: "Parent-Teacher Meeting Notice",
    tag: "General",
  },
  {
    date: "20 Oct 2026",
    title: "Sports & Cultural Week Registration Open",
    tag: "Events",
  },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-brand/20 blur-[120px]" />
        <div className="absolute top-[40%] left-[-10%] w-[400px] h-[400px] rounded-full bg-purple-600/15 blur-[100px]" />
        <div className="absolute bottom-[10%] right-[20%] w-[350px] h-[350px] rounded-full bg-brand/10 blur-[90px]" />
      </div>

      {/* ========== HERO ========== */}
      <section className="relative pt-12 pb-20 sm:pt-16 sm:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Text */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.12] tracking-tight mb-5">
                Kendrapara Evening
                <br />
                <span className="text-brand">Higher Secondary</span>
              </h1>

              <p className="text-white/50 text-base sm:text-lg leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">
                Science · Commerce · Arts — quality +2 education under CHSE
                Odisha at the heart of Kendrapara.
              </p>

              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand hover:bg-brand-light text-white font-semibold text-sm rounded-full transition-all shadow-glow"
                >
                  Admissions 2026-27
                  <ArrowRight size={16} strokeWidth={2.5} />
                </Link>
                <Link
                  href="/academics"
                  className="inline-flex items-center gap-2 px-6 py-3.5 glass-card hover:bg-white/[0.1] text-white/80 font-medium text-sm rounded-full transition-all"
                >
                  View Streams
                </Link>
              </div>
            </div>

            {/* Abstract 3D glass composition */}
            <div className="flex-1 flex justify-center">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80">
                {/* Back plate */}
                <div className="absolute inset-4 rounded-[2rem] glass-card rotate-6 animate-float-slow" />
                {/* Mid plate */}
                <div className="absolute inset-0 rounded-[2rem] glass-strong -rotate-3 animate-float shadow-glass" />
                {/* Front content */}
                <div className="absolute inset-6 rounded-[1.5rem] glass-strong flex flex-col items-center justify-center text-center p-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand/20 border border-brand/30 flex items-center justify-center mb-4">
                    <BookOpen className="text-brand" size={26} strokeWidth={1.5} />
                  </div>
                  <p className="font-bold text-lg tracking-tight">KEHSS</p>
                  <p className="text-white/40 text-sm mt-1">Since 2001</p>
                  <div className="mt-4 flex gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-white/10 text-white/60">Science</span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-white/10 text-white/60">Commerce</span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-white/10 text-white/60">Arts</span>
                  </div>
                </div>
                {/* Floating accent orbs */}
                <div className="absolute -top-2 -right-2 w-16 h-16 rounded-full bg-brand/30 blur-xl animate-float" />
                <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full bg-purple-500/20 blur-2xl animate-float-slow" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== STATS ========== */}
      <section className="relative pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {[
              { value: "2001", label: "Established" },
              { value: "550+", label: "Students" },
              { value: "3", label: "Streams" },
              { value: "25+", label: "Years" },
            ].map((s) => (
              <div key={s.label} className="glass-card rounded-2xl py-6 sm:py-8 text-center">
                <div className="text-2xl sm:text-3xl font-bold tracking-tight">{s.value}</div>
                <div className="text-xs text-white/35 mt-1.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== NOTICE BOARD ========== */}
      <section className="relative py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Notice Board</h2>
              <p className="text-white/40 text-sm mt-1.5">Latest updates from the school</p>
            </div>
            <Link href="/admissions" className="hidden sm:flex items-center gap-1.5 text-sm text-brand hover:text-brand-light transition-colors font-medium">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="glass-card rounded-2xl overflow-hidden divide-y divide-white/[0.06]">
            {notices.map((n, i) => (
              <div
                key={i}
                className="flex items-start sm:items-center gap-4 px-5 sm:px-6 py-4 hover:bg-white/[0.03] transition-colors"
              >
                <div className="w-9 h-9 rounded-xl bg-brand/15 border border-brand/20 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                  <Bell className="text-brand" size={15} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white/90 leading-snug">{n.title}</p>
                  <p className="text-xs text-white/30 mt-1">{n.date}</p>
                </div>
                <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-[10px] font-medium bg-white/[0.06] text-white/40 shrink-0">
                  {n.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== ABOUT ========== */}
      <section className="relative py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="glass-card rounded-3xl aspect-[4/3] flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-brand/10 to-transparent" />
              <div className="relative text-center p-8">
                <div className="w-16 h-16 mx-auto rounded-2xl glass-strong flex items-center justify-center mb-4">
                  <MapPin className="text-brand" size={26} />
                </div>
                <p className="font-semibold text-lg">Kajala Campus</p>
                <p className="text-white/40 text-sm mt-1">College Colony, Kendrapara</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-5">
                About the School
              </h2>
              <div className="space-y-4 text-white/50 text-[15px] leading-relaxed mb-7">
                <p>
                  Kendrapara Evening Higher Secondary School was established in
                  2001 and has served students of Kendrapara district for over
                  two decades.
                </p>
                <p>
                  A government-aided institution under the School & Mass
                  Education Department, Government of Odisha, affiliated to CHSE
                  Odisha for Class 11 and 12.
                </p>
                <p>
                  Located at Kajala (College Colony), the school offers Science,
                  Commerce and Arts streams in a supportive academic environment.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-light transition-colors"
              >
                Read more <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== STREAMS ========== */}
      <section className="relative py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Academic Streams</h2>
            <p className="text-white/40 text-sm mt-2">Class 11 & 12 under CHSE Odisha</p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {/* Science */}
            <div className="glass-card rounded-2xl p-6 sm:p-7 hover:bg-white/[0.07] transition-colors">
              <div className="w-11 h-11 rounded-xl bg-brand/15 border border-brand/20 flex items-center justify-center mb-5">
                <FlaskConical className="text-brand" size={20} />
              </div>
              <h3 className="text-lg font-bold mb-2">Science</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-5">
                Physics, Chemistry, Mathematics with Information Technology.
                Pathway to engineering, technology and research.
              </p>
              <ul className="space-y-2 text-[13px] text-white/50">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand shrink-0" /> Physics
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand shrink-0" /> Chemistry
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand shrink-0" /> Mathematics
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand shrink-0" /> Information Technology
                </li>
              </ul>
            </div>

            {/* Commerce */}
            <div className="glass-card rounded-2xl p-6 sm:p-7 hover:bg-white/[0.07] transition-colors">
              <div className="w-11 h-11 rounded-xl bg-brand/15 border border-brand/20 flex items-center justify-center mb-5">
                <Briefcase className="text-brand" size={20} />
              </div>
              <h3 className="text-lg font-bold mb-2">Commerce</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-5">
                Accountancy, Business Studies, Economics and related subjects.
                Foundation for CA, CS, business and finance careers.
              </p>
              <ul className="space-y-2 text-[13px] text-white/50">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand shrink-0" /> Accountancy
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand shrink-0" /> Business Studies
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand shrink-0" /> Economics
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand shrink-0" /> Electives as per CHSE
                </li>
              </ul>
            </div>

            {/* Arts */}
            <div className="glass-card rounded-2xl p-6 sm:p-7 hover:bg-white/[0.07] transition-colors">
              <div className="w-11 h-11 rounded-xl bg-brand/15 border border-brand/20 flex items-center justify-center mb-5">
                <Landmark className="text-brand" size={20} />
              </div>
              <h3 className="text-lg font-bold mb-2">Arts</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-5">
                Humanities and social sciences. Pathway to civil services, law,
                journalism, education and higher studies.
              </p>
              <ul className="space-y-2 text-[13px] text-white/50">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand shrink-0" /> History
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand shrink-0" /> Political Science
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand shrink-0" /> Economics
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand shrink-0" /> Odia · English
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              href="/academics"
              className="inline-flex items-center gap-2 px-6 py-3 glass-card hover:bg-white/[0.1] text-sm font-semibold rounded-full transition-all"
            >
              Full Academic Details
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== FACILITIES ========== */}
      <section className="relative py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Facilities</h2>
            <p className="text-white/40 text-sm mt-2">Infrastructure that supports learning</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { icon: Library, title: "Library" },
              { icon: Microscope, title: "Science Labs" },
              { icon: Monitor, title: "Computer Lab" },
              { icon: Users, title: "Classrooms" },
              { icon: BookOpen, title: "Study Spaces" },
              { icon: Calendar, title: "Exam Centre" },
              { icon: MapPin, title: "Central Location" },
              { icon: Phone, title: "Office Support" },
            ].map((f) => (
              <div
                key={f.title}
                className="glass-card rounded-2xl p-5 text-center hover:bg-white/[0.08] transition-colors"
              >
                <div className="w-10 h-10 mx-auto rounded-xl bg-white/[0.06] flex items-center justify-center mb-3">
                  <f.icon className="text-brand" size={18} strokeWidth={1.75} />
                </div>
                <p className="text-sm font-medium text-white/80">{f.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== ADMISSIONS ========== */}
      <section className="relative py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="glass-card rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand/20 blur-[80px] rounded-full" />
            <div className="relative">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                Admissions 2026-27
              </h2>
              <p className="text-white/45 text-[15px] leading-relaxed max-w-xl mb-8">
                Admissions are conducted through the SAMS Odisha portal. Select
                Kendrapara Evening Higher Secondary School and your preferred
                stream — Science, Commerce or Arts.
              </p>

              <div className="grid sm:grid-cols-4 gap-4 mb-8">
                {[
                  { step: "1", title: "Eligibility", desc: "Class 10 pass" },
                  { step: "2", title: "Apply SAMS", desc: "Fill CAF online" },
                  { step: "3", title: "Select KEHSS", desc: "Choose stream" },
                  { step: "4", title: "Confirm", desc: "Report to school" },
                ].map((s) => (
                  <div key={s.step} className="bg-white/[0.04] rounded-xl p-4 border border-white/[0.06]">
                    <div className="text-brand font-bold text-lg mb-1">{s.step}</div>
                    <div className="text-sm font-medium">{s.title}</div>
                    <div className="text-xs text-white/35 mt-0.5">{s.desc}</div>
                  </div>
                ))}
              </div>

              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand hover:bg-brand-light font-semibold text-sm rounded-full transition-all shadow-glow"
              >
                Admission Guidelines
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== INFO GRID ========== */}
      <section className="relative py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-8 text-center">
            School Information
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { label: "Full Name", value: "Kendrapara Evening Higher Secondary School" },
              { label: "Established", value: "2001" },
              { label: "Management", value: "Government Aided · SME Dept" },
              { label: "Affiliation", value: "CHSE Odisha" },
              { label: "UDISE", value: "21101002188" },
              { label: "Classes", value: "11 & 12" },
              { label: "Streams", value: "Science · Commerce · Arts" },
              { label: "Type", value: "Co-educational · Evening" },
              { label: "Address", value: "Kajala, Ward No. 05, Kendrapara" },
              { label: "PIN", value: "754211" },
              { label: "Phone", value: "06727-233306" },
              { label: "District", value: "Kendrapara, Odisha" },
            ].map((item) => (
              <div key={item.label} className="glass-card rounded-xl px-5 py-4">
                <div className="text-[11px] text-white/30 uppercase tracking-wider mb-1">{item.label}</div>
                <div className="text-sm font-medium text-white/80">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CONTACT ========== */}
      <section className="relative py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="glass-card rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-brand/15 blur-[60px] rounded-full" />
            <div className="relative">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">Get in Touch</h2>
              <p className="text-white/40 text-[15px] max-w-md mx-auto mb-8">
                Questions about admissions or the school? Reach out to the office.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-8 text-sm text-white/50">
                <span className="flex items-center gap-2">
                  <MapPin size={15} className="text-brand" /> Kajala, College Colony, Kendrapara
                </span>
                <span className="flex items-center gap-2">
                  <Phone size={15} className="text-brand" /> 06727-233306
                </span>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand hover:bg-brand-light font-semibold text-sm rounded-full transition-all shadow-glow"
              >
                Contact Us
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}