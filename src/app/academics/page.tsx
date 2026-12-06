import { BookOpen, Code, FlaskConical, Landmark, Briefcase, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AcademicsPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-brand/15 blur-[100px]" />
      </div>

      <section className="pt-14 sm:pt-20 pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Academic Programs
          </h1>
          <p className="text-white/45 text-base sm:text-lg max-w-xl leading-relaxed">
            Class 11 & 12 — Science, Commerce and Arts under CHSE Odisha.
          </p>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Science */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-brand/15 border border-brand/20 flex items-center justify-center">
                <FlaskConical className="text-brand" size={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Science</h2>
                <p className="text-sm text-white/40">PCM + Information Technology</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5 max-w-3xl">
              For students aiming at Engineering, Technology, Research and related fields. Core
              subjects with modern IT skills.
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {["Physics", "Chemistry", "Mathematics", "Information Technology"].map((s) => (
                <div key={s} className="bg-white/[0.04] rounded-xl px-4 py-3 border border-white/[0.06] text-sm font-medium flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand shrink-0" /> {s}
                </div>
              ))}
            </div>
          </div>

          {/* Commerce */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-brand/15 border border-brand/20 flex items-center justify-center">
                <Briefcase className="text-brand" size={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Commerce</h2>
                <p className="text-sm text-white/40">Business · Accounts · Economics</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5 max-w-3xl">
              Foundation for careers in Accountancy, Business, Banking, CA, CS and finance. Builds
              practical understanding of commerce and economics.
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {["Accountancy", "Business Studies", "Economics", "Electives (CHSE)"].map((s) => (
                <div key={s} className="bg-white/[0.04] rounded-xl px-4 py-3 border border-white/[0.06] text-sm font-medium flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-brand shrink-0" /> {s}
                </div>
              ))}
            </div>
          </div>

          {/* Arts */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-brand/15 border border-brand/20 flex items-center justify-center">
                <Landmark className="text-brand" size={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Arts</h2>
                <p className="text-sm text-white/40">Humanities & Social Sciences</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5 max-w-3xl">
              Builds critical thinking and communication skills. Pathway to Civil Services, Law,
              Journalism, Education and higher studies in Humanities.
            </p>
            <div className="flex items-start gap-3 bg-white/[0.04] rounded-xl p-4 border border-white/[0.06]">
              <BookOpen className="text-brand shrink-0 mt-0.5" size={18} />
              <div>
                <div className="font-semibold text-sm mb-1">Core Focus</div>
                <div className="text-sm text-white/45">
                  History, Political Science, Economics, Odia, English and other CHSE electives.
                </div>
              </div>
            </div>
          </div>

          <div className="text-center pt-4">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-light font-semibold text-sm rounded-full transition-colors shadow-glow"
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