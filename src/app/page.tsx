import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  Users,
  Trophy,
  Calendar,
} from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-soft via-white to-brand-muted">
        {/* Decorative blobs */}
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-brand/5 blur-2xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
            {/* Text */}
            <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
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

              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand hover:bg-brand-dark text-white font-semibold text-[14px] rounded-full transition-colors shadow-soft"
              >
                Explore Our School
                <ArrowRight size={16} strokeWidth={2.5} />
              </Link>
            </div>

            {/* Circular image frame */}
            <div className="flex-1 order-1 lg:order-2 flex justify-center">
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
                {/* Red accent curve */}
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

          {/* Feature icons */}
          <div className="mt-14 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto lg:max-w-none lg:mx-0">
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

      {/* About section */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Image placeholder */}
            <div className="w-full md:w-1/2">
              <div className="rounded-2xl overflow-hidden shadow-card aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center border border-gray-100">
                <div className="text-center p-8">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-brand/10 flex items-center justify-center mb-4">
                    <svg viewBox="0 0 24 24" className="w-8 h-8 text-brand" fill="currentColor">
                      <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3z" />
                    </svg>
                  </div>
                  <p className="font-semibold text-charcoal">Kajala Campus</p>
                  <p className="text-sm text-gray-500 mt-1">Kendrapara, Odisha</p>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="w-full md:w-1/2">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-0.5 bg-brand rounded-full" />
                <span className="text-brand font-semibold text-sm">About Our School</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal leading-tight mb-4">
                Empowering Minds,
                <br />
                Enriching Lives
              </h2>
              <p className="text-gray-600 text-[15px] leading-relaxed mb-6">
                Established in 2001, KEHSS is a government-aided institution
                under CHSE Odisha. We provide quality Class 11 & 12 education
                with a focus on Science (PCM + IT) and Arts streams, fostering
                innovation and building a better tomorrow for our students.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white font-semibold text-sm rounded-full transition-colors"
              >
                Know More
                <ArrowRight size={15} strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-brand-soft/50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Text */}
            <div className="w-full md:w-1/2 order-2 md:order-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-0.5 bg-brand rounded-full" />
                <span className="text-brand font-semibold text-sm">Our Programs</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal leading-tight mb-4">
                Streams for a
                <br />
                Successful Career
              </h2>
              <p className="text-gray-600 text-[15px] leading-relaxed mb-6">
                Choose from Science (Physics, Chemistry, Mathematics +
                Information Technology) or Arts streams — designed to help you
                achieve your goals under CHSE Odisha curriculum.
              </p>
              <Link
                href="/academics"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white font-semibold text-sm rounded-full transition-colors"
              >
                View All Streams
                <ArrowRight size={15} strokeWidth={2.5} />
              </Link>
            </div>

            {/* Image placeholder */}
            <div className="w-full md:w-1/2 order-1 md:order-2">
              <div className="rounded-2xl overflow-hidden shadow-card aspect-[4/3] bg-gradient-to-br from-brand/15 to-brand/5 flex items-center justify-center border border-brand/10">
                <div className="text-center p-8">
                  <div className="flex justify-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-brand/20 flex items-center justify-center">
                      <GraduationCap className="text-brand" size={22} />
                    </div>
                    <div className="w-12 h-12 rounded-full bg-brand/20 flex items-center justify-center">
                      <Trophy className="text-brand" size={22} />
                    </div>
                  </div>
                  <p className="font-semibold text-charcoal">Science & Arts</p>
                  <p className="text-sm text-gray-500 mt-1">Class 11 & 12 · CHSE</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News / Admissions */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Text */}
            <div className="w-full md:w-1/2">
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="text-brand" size={16} />
                <span className="text-brand font-semibold text-sm">Admissions & Updates</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal leading-tight mb-4">
                Stay Updated
              </h2>
              <p className="text-gray-600 text-[15px] leading-relaxed mb-6">
                Admissions for the academic session are conducted through the
                SAMS Odisha portal. Get the latest news, events and announcements
                from KEHSS.
              </p>
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white font-semibold text-sm rounded-full transition-colors"
              >
                View Admissions
                <ArrowRight size={15} strokeWidth={2.5} />
              </Link>
            </div>

            {/* Card */}
            <div className="w-full md:w-1/2">
              <div className="rounded-2xl overflow-hidden shadow-card aspect-[4/3] bg-gradient-to-br from-gray-50 to-white flex items-center justify-center border border-gray-100">
                <div className="text-center p-8">
                  <div className="w-16 h-16 mx-auto rounded-full bg-brand flex items-center justify-center mb-4 shadow-soft">
                    <GraduationCap className="text-white" size={28} />
                  </div>
                  <p className="font-bold text-charcoal text-lg">Admissions 2026-27</p>
                  <p className="text-sm text-gray-500 mt-1.5">via SAMS Odisha Portal</p>
                  <p className="text-xs text-brand font-medium mt-3">Government Aided · UDISE 21101002188</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}