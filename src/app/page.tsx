import Link from "next/link";
import { ArrowRight, BookOpen, Users, Award, MapPin } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-charcoal via-gray-900 to-charcoal text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMDIwMjAiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAyLTRzLTItMi00LTItNCAyLTQgMiAyIDIgNCAyIDQtMiA0LTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-crimson/20 text-crimson-light text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-crimson animate-pulse"></span>
              Government Aided • CHSE Odisha
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Kendrapara Evening
              <br />
              <span className="text-crimson-light">Higher Secondary School</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 max-w-2xl">
              Empowering students through quality education in Science (PCM + IT)
              and Arts streams. Building futures since 2001 in the heart of
              Kendrapara.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 px-6 py-3 bg-crimson hover:bg-crimson-dark text-white font-medium rounded-lg transition-colors"
              >
                Admissions 2026-27
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/academics"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg transition-colors border border-white/20"
              >
                Explore Academics
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-serif font-bold text-crimson">
                2001
              </div>
              <div className="text-sm text-gray-500 mt-1">Established</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-serif font-bold text-crimson">
                550+
              </div>
              <div className="text-sm text-gray-500 mt-1">Students</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-serif font-bold text-crimson">
                11-12
              </div>
              <div className="text-sm text-gray-500 mt-1">Classes</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-serif font-bold text-crimson">
                CHSE
              </div>
              <div className="text-sm text-gray-500 mt-1">Affiliated</div>
            </div>
          </div>
        </div>
      </section>

      {/* Streams */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">
              Academic Streams
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose the path that matches your ambition. We offer focused
              programs in Science and Arts under the Council of Higher Secondary
              Education, Odisha.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Science Card */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-crimson/10 flex items-center justify-center mb-5">
                <BookOpen className="text-crimson" size={24} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-3">Science</h3>
              <p className="text-gray-600 mb-4">
                Physics • Chemistry • Mathematics + Information Technology (IT)
              </p>
              <ul className="space-y-2 text-sm text-gray-500 mb-6">
                <li>• Strong foundation for Engineering & Technology careers</li>
                <li>• Modern IT component for digital skills</li>
                <li>• Practical laboratory exposure</li>
              </ul>
              <Link
                href="/academics"
                className="inline-flex items-center gap-1 text-crimson font-medium text-sm hover:gap-2 transition-all"
              >
                Learn more <ArrowRight size={16} />
              </Link>
            </div>

            {/* Arts Card */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-crimson/10 flex items-center justify-center mb-5">
                <Users className="text-crimson" size={24} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-3">Arts</h3>
              <p className="text-gray-600 mb-4">
                Humanities & Social Sciences stream under CHSE Odisha
              </p>
              <ul className="space-y-2 text-sm text-gray-500 mb-6">
                <li>• Develop critical thinking & communication skills</li>
                <li>• Pathway to Civil Services, Law, Journalism</li>
                <li>• Strong academic support system</li>
              </ul>
              <Link
                href="/academics"
                className="inline-flex items-center gap-1 text-crimson font-medium text-sm hover:gap-2 transition-all"
              >
                Learn more <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why KEHSS */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
                Why choose KEHSS?
              </h2>
              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-crimson/10 flex items-center justify-center shrink-0">
                    <Award className="text-crimson" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Government Aided</h4>
                    <p className="text-gray-600 text-sm">
                      Fully aided by the School & Mass Education Department,
                      Government of Odisha.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-crimson/10 flex items-center justify-center shrink-0">
                    <BookOpen className="text-crimson" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">CHSE Affiliated</h4>
                    <p className="text-gray-600 text-sm">
                      Recognized by the Council of Higher Secondary Education,
                      Odisha for Class 11 & 12.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-crimson/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-crimson" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Prime Location</h4>
                    <p className="text-gray-600 text-sm">
                      Situated at Kajala, College Colony — easily accessible in
                      Kendrapara town.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-crimson to-crimson-dark rounded-2xl p-8 md:p-10 text-white">
              <h3 className="font-serif text-2xl font-bold mb-4">
                Ready to join us?
              </h3>
              <p className="text-white/90 mb-6 leading-relaxed">
                Admissions for the academic session are conducted through the
                SAMS Odisha portal. Stay updated with the latest notifications.
              </p>
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-crimson font-medium rounded-lg hover:bg-gray-100 transition-colors"
              >
                Admission Guidelines
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}