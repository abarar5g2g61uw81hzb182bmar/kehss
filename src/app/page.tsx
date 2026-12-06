import Link from "next/link";
import { ArrowRight, BookOpen, Users, Award, MapPin, ChevronRight } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-charcoal text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-crimson/20 via-transparent to-transparent" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-[12px] font-medium tracking-wide text-white/80 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-crimson-light" />
              Government Aided · CHSE Odisha · Est. 2001
            </div>

            <h1 className="font-serif text-[2.75rem] sm:text-5xl md:text-[3.5rem] font-bold leading-[1.1] tracking-tight mb-6">
              Kendrapara Evening
              <br />
              <span className="text-crimson-light">Higher Secondary School</span>
            </h1>

            <p className="text-lg md:text-xl text-white/60 leading-relaxed mb-10 max-w-xl font-light">
              Quality education in Science (PCM + IT) and Arts.
              Building futures in the heart of Kendrapara.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-crimson hover:bg-crimson-dark text-white text-[14px] font-semibold rounded-full transition-all duration-200 shadow-lg shadow-crimson/25"
              >
                Admissions 2026-27
                <ArrowRight size={16} strokeWidth={2.5} />
              </Link>
              <Link
                href="/academics"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white text-[14px] font-medium rounded-full transition-all duration-200 border border-white/10"
              >
                Explore Academics
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-stone-100">
            {[
              { value: "2001", label: "Established" },
              { value: "550+", label: "Students" },
              { value: "11–12", label: "Classes" },
              { value: "CHSE", label: "Affiliated" },
            ].map((stat) => (
              <div key={stat.label} className="py-8 md:py-10 text-center">
                <div className="font-serif text-3xl md:text-4xl font-bold text-charcoal tracking-tight">
                  {stat.value}
                </div>
                <div className="text-[12px] uppercase tracking-[0.12em] text-stone-400 mt-1.5 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Streams */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-14">
            <p className="text-[12px] uppercase tracking-[0.16em] text-crimson font-semibold mb-3">
              Academic Programs
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal tracking-tight">
              Choose Your Path
            </h2>
            <p className="text-stone-500 mt-4 max-w-lg mx-auto leading-relaxed">
              Two focused streams under the Council of Higher Secondary Education, Odisha.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Science */}
            <div className="group bg-white rounded-2xl p-8 md:p-9 border border-stone-200 hover:border-crimson/30 hover:shadow-elevated transition-all duration-300">
              <div className="w-11 h-11 rounded-xl bg-crimson/8 flex items-center justify-center mb-6 group-hover:bg-crimson/12 transition-colors">
                <BookOpen className="text-crimson" size={20} strokeWidth={1.75} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-charcoal mb-2 tracking-tight">
                Science
              </h3>
              <p className="text-stone-500 text-[14px] mb-5 leading-relaxed">
                Physics · Chemistry · Mathematics + Information Technology
              </p>
              <ul className="space-y-2.5 text-[13.5px] text-stone-500 mb-7">
                <li className="flex items-start gap-2">
                  <span className="text-crimson mt-1">·</span>
                  Strong foundation for Engineering & Technology
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-crimson mt-1">·</span>
                  Modern IT component for digital skills
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-crimson mt-1">·</span>
                  Practical laboratory exposure
                </li>
              </ul>
              <Link
                href="/academics"
                className="inline-flex items-center gap-1.5 text-crimson text-[13.5px] font-semibold hover:gap-2.5 transition-all"
              >
                Learn more <ChevronRight size={15} strokeWidth={2.5} />
              </Link>
            </div>

            {/* Arts */}
            <div className="group bg-white rounded-2xl p-8 md:p-9 border border-stone-200 hover:border-crimson/30 hover:shadow-elevated transition-all duration-300">
              <div className="w-11 h-11 rounded-xl bg-crimson/8 flex items-center justify-center mb-6 group-hover:bg-crimson/12 transition-colors">
                <Users className="text-crimson" size={20} strokeWidth={1.75} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-charcoal mb-2 tracking-tight">
                Arts
              </h3>
              <p className="text-stone-500 text-[14px] mb-5 leading-relaxed">
                Humanities & Social Sciences under CHSE Odisha
              </p>
              <ul className="space-y-2.5 text-[13.5px] text-stone-500 mb-7">
                <li className="flex items-start gap-2">
                  <span className="text-crimson mt-1">·</span>
                  Critical thinking & communication skills
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-crimson mt-1">·</span>
                  Pathway to Civil Services, Law, Journalism
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-crimson mt-1">·</span>
                  Strong academic support system
                </li>
              </ul>
              <Link
                href="/academics"
                className="inline-flex items-center gap-1.5 text-crimson text-[13.5px] font-semibold hover:gap-2.5 transition-all"
              >
                Learn more <ChevronRight size={15} strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why KEHSS */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <div>
              <p className="text-[12px] uppercase tracking-[0.16em] text-crimson font-semibold mb-3">
                Why KEHSS
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-8">
                An institution built
                <br />on purpose
              </h2>

              <div className="space-y-6">
                {[
                  {
                    icon: Award,
                    title: "Government Aided",
                    desc: "Fully aided by the School & Mass Education Department, Government of Odisha.",
                  },
                  {
                    icon: BookOpen,
                    title: "CHSE Affiliated",
                    desc: "Recognized by the Council of Higher Secondary Education, Odisha for Class 11 & 12.",
                  },
                  {
                    icon: MapPin,
                    title: "Prime Location",
                    desc: "Situated at Kajala, College Colony — easily accessible in Kendrapara town.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center shrink-0">
                      <item.icon className="text-crimson" size={18} strokeWidth={1.75} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[15px] text-charcoal mb-0.5">
                        {item.title}
                      </h4>
                      <p className="text-stone-500 text-[13.5px] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-crimson to-crimson-dark rounded-2xl p-9 md:p-11 text-white shadow-elevated">
                <p className="text-[12px] uppercase tracking-[0.14em] text-white/60 font-medium mb-4">
                  Admissions Open
                </p>
                <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4 tracking-tight">
                  Ready to join us?
                </h3>
                <p className="text-white/75 leading-relaxed mb-8 text-[15px]">
                  Admissions for the academic session are conducted through the
                  SAMS Odisha portal. Stay updated with the latest notifications.
                </p>
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white text-crimson text-[14px] font-semibold rounded-full hover:bg-stone-50 transition-colors"
                >
                  Admission Guidelines
                  <ArrowRight size={15} strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}