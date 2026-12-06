import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  Users,
  Trophy,
  Calendar,
  BookOpen,
  FlaskConical,
  Code,
  Landmark,
  MapPin,
  Phone,
  Building2,
  Award,
  Clock,
  CheckCircle2,
  Library,
  Microscope,
  Monitor,
  Bus,
} from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* ========== HERO ========== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-soft via-white to-brand-muted">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-brand/5 blur-2xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
            <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/10 text-brand text-xs font-semibold mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                Government Aided · CHSE Odisha · Est. 2001
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.15] tracking-tight text-charcoal mb-4">
                Build Your{" "}
                <span className="text-brand">Bright Future</span>
              </h1>

              <p className="text-brand font-semibold text-base sm:text-lg mb-3 tracking-wide">
                Learn · Grow · Excel
              </p>

              <p className="text-gray-600 text-[15px] sm:text-base leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">
                Quality education in Science (PCM + IT) and Arts streams under
                CHSE Odisha. A supportive community at Kendrapara Evening Higher
                Secondary School.
              </p>

              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand hover:bg-brand-dark text-white font-semibold text-[14px] rounded-full transition-colors shadow-soft"
                >
                  Admissions 2026-27
                  <ArrowRight size={16} strokeWidth={2.5} />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white hover:bg-gray-50 text-charcoal font-semibold text-[14px] rounded-full transition-colors border border-gray-200"
                >
                  Explore Our School
                </Link>
              </div>
            </div>

            <div className="flex-1 order-1 lg:order-2 flex justify-center">
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
                <div className="absolute -inset-3 rounded-full border-[6px] border-brand/20" />
                <div className="absolute -right-1 top-8 bottom-8 w-3 bg-brand rounded-full" />
                <div className="absolute inset-0 rounded-full overflow-hidden bg-gradient-to-br from-brand/20 to-brand/5 border-4 border-white shadow-card flex items-center justify-center">
                  <div className="text-center p-6">
                    <GraduationCap className="mx-auto text-brand mb-3" size={48} strokeWidth={1.5} />
                    <p className="font-bold text-charcoal text-lg">KEHSS</p>
                    <p className="text-sm text-gray-500 mt-1">Est. 2001</p>
                    <p className="text-xs text-brand font-medium mt-2">CHSE Odisha</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto lg:max-w-none">
            {[
              { icon: GraduationCap, label: "Academic Excellence" },
              { icon: Users, label: "Supportive Community" },
              { icon: Trophy, label: "Holistic Development" },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-full bg-brand/10 flex items-center justify-center mb-2.5">
                  <item.icon className="text-brand" size={22} strokeWidth={1.75} />
                </div>
                <p className="text-[11px] sm:text-[13px] font-semibold text-charcoal leading-tight">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== STATS ========== */}
      <section className="bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
            {[
              { value: "2001", label: "Established" },
              { value: "550+", label: "Students" },
              { value: "2", label: "Streams" },
              { value: "25+", label: "Years of Service" },
            ].map((stat) => (
              <div key={stat.label} className="py-8 sm:py-10 text-center">
                <div className="text-3xl sm:text-4xl font-bold text-brand tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-gray-500 mt-1.5 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== ABOUT ========== */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14">
            <div className="w-full md:w-1/2">
              <div className="rounded-2xl overflow-hidden shadow-card aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center border border-gray-100">
                <div className="text-center p-8">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-brand/10 flex items-center justify-center mb-4">
                    <Building2 className="text-brand" size={28} />
                  </div>
                  <p className="font-semibold text-charcoal text-lg">Kajala Campus</p>
                  <p className="text-sm text-gray-500 mt-1">College Colony, Kendrapara</p>
                  <p className="text-xs text-brand font-medium mt-2">Odisha – 754211</p>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-0.5 bg-brand rounded-full" />
                <span className="text-brand font-semibold text-sm">About Our School</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal leading-tight mb-5">
                Empowering Minds,
                <br />
                Enriching Lives
              </h2>
              <div className="space-y-4 text-gray-600 text-[15px] leading-relaxed mb-7">
                <p>
                  Established in <strong className="text-charcoal">2001</strong>, Kendrapara Evening
                  Higher Secondary School (KEHSS) has been a trusted name in higher secondary
                  education in Kendrapara district for over two decades.
                </p>
                <p>
                  As a <strong className="text-charcoal">Government Aided</strong> institution under
                  the School & Mass Education Department, Government of Odisha, we are fully
                  affiliated to the Council of Higher Secondary Education (CHSE), Odisha.
                </p>
                <p>
                  Located at Kajala (College Colony) in the heart of Kendrapara town, KEHSS offers
                  Class 11 and Class 12 education with a strong focus on both academic excellence
                  and overall student development.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white font-semibold text-sm rounded-full transition-colors"
              >
                Know More About Us
                <ArrowRight size={15} strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== WHY KEHSS ========== */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-brand-soft/60 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-8 h-0.5 bg-brand rounded-full" />
              <span className="text-brand font-semibold text-sm">Why Choose Us</span>
              <div className="w-8 h-0.5 bg-brand rounded-full" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
              Why Students Choose KEHSS
            </h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto text-[15px]">
              A government-aided school that combines quality teaching with a supportive environment.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Award,
                title: "Government Aided",
                desc: "Fully aided by the School & Mass Education Department, Government of Odisha — ensuring affordable, quality education.",
              },
              {
                icon: BookOpen,
                title: "CHSE Affiliated",
                desc: "Recognized by the Council of Higher Secondary Education, Odisha for Class 11 and Class 12 examinations.",
              },
              {
                icon: FlaskConical,
                title: "Science with IT",
                desc: "PCM stream combined with Information Technology — preparing students for engineering and digital careers.",
              },
              {
                icon: Landmark,
                title: "Arts Stream",
                desc: "Strong foundation in Humanities for students aiming at civil services, law, journalism and higher studies.",
              },
              {
                icon: MapPin,
                title: "Prime Location",
                desc: "Situated at Kajala, College Colony — easily accessible from all parts of Kendrapara town.",
              },
              {
                icon: Users,
                title: "Supportive Faculty",
                desc: "Dedicated teachers who guide students through academics, career choices and personal growth.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-card transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-brand/10 flex items-center justify-center mb-4">
                  <item.icon className="text-brand" size={20} strokeWidth={1.75} />
                </div>
                <h3 className="font-bold text-charcoal mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== ACADEMIC STREAMS ========== */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-8 h-0.5 bg-brand rounded-full" />
              <span className="text-brand font-semibold text-sm">Our Programs</span>
              <div className="w-8 h-0.5 bg-brand rounded-full" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
              Academic Streams
            </h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto text-[15px]">
              Class 11 & 12 programs under CHSE Odisha curriculum.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {/* Science Card */}
            <div className="bg-gradient-to-br from-brand-soft to-white rounded-2xl border border-brand/15 p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-brand/15 flex items-center justify-center">
                  <FlaskConical className="text-brand" size={22} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-charcoal">Science Stream</h3>
                  <p className="text-sm text-gray-500">PCM + Information Technology</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Ideal for students aiming for Engineering, Technology, Medical preparation support,
                and research-oriented careers. Includes modern IT component for digital skills.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { icon: BookOpen, name: "Physics" },
                  { icon: FlaskConical, name: "Chemistry" },
                  { icon: Award, name: "Mathematics" },
                  { icon: Code, name: "Information Technology" },
                ].map((s) => (
                  <div
                    key={s.name}
                    className="flex items-center gap-2 bg-white rounded-lg px-3 py-2.5 border border-gray-100 text-sm font-medium text-charcoal"
                  >
                    <s.icon className="text-brand shrink-0" size={15} />
                    {s.name}
                  </div>
                ))}
              </div>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="text-brand shrink-0 mt-0.5" size={15} />
                  Strong foundation for JEE / engineering entrances
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="text-brand shrink-0 mt-0.5" size={15} />
                  Practical laboratory exposure
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="text-brand shrink-0 mt-0.5" size={15} />
                  IT skills for digital-age careers
                </li>
              </ul>
            </div>

            {/* Arts Card */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-150 p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center">
                  <Landmark className="text-brand" size={22} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-charcoal">Arts Stream</h3>
                  <p className="text-sm text-gray-500">Humanities & Social Sciences</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Builds critical thinking, communication and analytical skills. Opens pathways to
                Civil Services, Law, Journalism, Education, Social Work and higher studies.
              </p>
              <div className="bg-white rounded-xl p-4 border border-gray-100 mb-6">
                <div className="flex items-start gap-3">
                  <BookOpen className="text-brand shrink-0 mt-0.5" size={18} />
                  <div>
                    <div className="font-semibold text-sm text-charcoal mb-1">Core Subjects</div>
                    <div className="text-sm text-gray-500 leading-relaxed">
                      History, Political Science, Economics, Odia, English and other electives as
                      per CHSE Odisha curriculum.
                    </div>
                  </div>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="text-brand shrink-0 mt-0.5" size={15} />
                  Pathway to UPSC / OPSC and civil services
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="text-brand shrink-0 mt-0.5" size={15} />
                  Strong communication & analytical skills
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="text-brand shrink-0 mt-0.5" size={15} />
                  Flexible career options after +2
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/academics"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-dark text-white font-semibold text-sm rounded-full transition-colors shadow-soft"
            >
              View Full Academic Details
              <ArrowRight size={15} strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== FACILITIES ========== */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-brand-soft/50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-8 h-0.5 bg-brand rounded-full" />
              <span className="text-brand font-semibold text-sm">Campus Life</span>
              <div className="w-8 h-0.5 bg-brand rounded-full" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
              Facilities & Infrastructure
            </h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto text-[15px]">
              Supporting every student with the resources they need to succeed.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              { icon: Library, title: "Library", desc: "Study resources & reference books" },
              { icon: Microscope, title: "Science Labs", desc: "Physics & Chemistry practicals" },
              { icon: Monitor, title: "IT / Computer", desc: "Digital skills & programming" },
              { icon: Users, title: "Classrooms", desc: "Spacious teaching spaces" },
              { icon: Trophy, title: "Sports", desc: "Physical activities & games" },
              { icon: Bus, title: "Accessible", desc: "Central Kendrapara location" },
              { icon: Clock, title: "Evening Mode", desc: "Flexible for working students" },
              { icon: Building2, title: "Campus", desc: "Kajala, College Colony" },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-5 border border-gray-100 text-center hover:shadow-card transition-shadow"
              >
                <div className="w-11 h-11 mx-auto rounded-xl bg-brand/10 flex items-center justify-center mb-3">
                  <item.icon className="text-brand" size={20} strokeWidth={1.75} />
                </div>
                <h3 className="font-semibold text-sm text-charcoal mb-1">{item.title}</h3>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/facilities"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-gray-50 text-charcoal font-semibold text-sm rounded-full transition-colors border border-gray-200"
            >
              Explore Facilities
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== ADMISSION PROCESS ========== */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-8 h-0.5 bg-brand rounded-full" />
              <span className="text-brand font-semibold text-sm">Admissions</span>
              <div className="w-8 h-0.5 bg-brand rounded-full" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
              How to Apply
            </h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto text-[15px]">
              Admissions are conducted through the SAMS Odisha portal.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {[
              {
                step: "01",
                title: "Check Eligibility",
                desc: "Passed Class 10 from a recognized board. Meet subject requirements for your chosen stream.",
              },
              {
                step: "02",
                title: "Apply on SAMS",
                desc: "Fill the Common Application Form (CAF) on the SAMS Odisha portal during the admission window.",
              },
              {
                step: "03",
                title: "Select KEHSS",
                desc: "Choose Kendrapara Evening Higher Secondary School and your preferred stream (Science / Arts).",
              },
              {
                step: "04",
                title: "Confirm Admission",
                desc: "After selection, report to the school with documents and complete the admission formalities.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative bg-gray-50 rounded-2xl p-6 border border-gray-100"
              >
                <div className="text-3xl font-bold text-brand/20 mb-3">{item.step}</div>
                <h3 className="font-bold text-charcoal mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-brand rounded-2xl p-8 sm:p-10 text-white text-center">
            <h3 className="text-xl sm:text-2xl font-bold mb-3">Admissions 2026-27</h3>
            <p className="text-white/80 text-[15px] max-w-lg mx-auto mb-6 leading-relaxed">
              Stay updated with SAMS Odisha notifications for the exact admission schedule.
              For queries, contact the school office.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-brand font-semibold text-sm rounded-full hover:bg-gray-50 transition-colors"
              >
                Admission Guidelines
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/15 hover:bg-white/25 text-white font-semibold text-sm rounded-full transition-colors border border-white/20"
              >
                Contact Office
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== QUICK FACTS ========== */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-brand-soft/40 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-8 h-0.5 bg-brand rounded-full" />
              <span className="text-brand font-semibold text-sm">At a Glance</span>
              <div className="w-8 h-0.5 bg-brand rounded-full" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
              School Information
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { label: "Full Name", value: "Kendrapara Evening Higher Secondary School" },
              { label: "Short Name", value: "KEHSS" },
              { label: "Established", value: "2001" },
              { label: "Management", value: "Government Aided (SME Dept, Odisha)" },
              { label: "Affiliation", value: "CHSE Odisha" },
              { label: "UDISE Code", value: "21101002188" },
              { label: "Classes", value: "Class 11 & Class 12" },
              { label: "Streams", value: "Science (PCM + IT), Arts" },
              { label: "Type", value: "Co-educational · Urban · Evening" },
              { label: "Address", value: "Kajala, Ward No. 05, College Colony" },
              { label: "District", value: "Kendrapara, Odisha – 754211" },
              { label: "Phone", value: "06727-233306" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-xl px-5 py-4 border border-gray-100 flex flex-col"
              >
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">
                  {item.label}
                </span>
                <span className="text-sm font-semibold text-charcoal">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CONTACT CTA ========== */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-charcoal rounded-2xl p-8 sm:p-12 text-center text-white">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Visit Us or Get in Touch</h2>
            <p className="text-white/70 text-[15px] max-w-md mx-auto mb-8 leading-relaxed">
              Have questions about admissions, streams or the school? We are here to help.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <div className="flex items-center gap-2 text-sm text-white/80">
                <MapPin size={16} className="text-brand" />
                Kajala, College Colony, Kendrapara
              </div>
              <div className="flex items-center gap-2 text-sm text-white/80">
                <Phone size={16} className="text-brand" />
                06727-233306
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-dark text-white font-semibold text-sm rounded-full transition-colors"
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