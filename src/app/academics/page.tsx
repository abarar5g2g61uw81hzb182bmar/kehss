import { BookOpen, Code, FlaskConical, Landmark } from "lucide-react";

export default function AcademicsPage() {
  return (
    <div className="bg-ivory">
      <section className="bg-charcoal text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Academics
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Class 11 & 12 programs under CHSE Odisha — Science (PCM + IT) and
            Arts streams.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Science Stream */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-crimson/10 flex items-center justify-center">
                <FlaskConical className="text-crimson" size={24} />
              </div>
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold">
                  Science Stream
                </h2>
                <p className="text-gray-500 text-sm">
                  Physics • Chemistry • Mathematics + Information Technology
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="p-6 md:p-8">
                <p className="text-gray-600 leading-relaxed mb-6">
                  The Science stream at KEHSS is designed for students aspiring
                  for careers in Engineering, Technology, Research, and related
                  fields. With a strong emphasis on core subjects and modern IT
                  skills, students receive a balanced foundation for higher
                  studies.
                </p>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-ivory rounded-xl p-5">
                    <div className="font-semibold mb-1">Physics</div>
                    <div className="text-sm text-gray-500">
                      Mechanics, Optics, Modern Physics & more
                    </div>
                  </div>
                  <div className="bg-ivory rounded-xl p-5">
                    <div className="font-semibold mb-1">Chemistry</div>
                    <div className="text-sm text-gray-500">
                      Physical, Organic & Inorganic Chemistry
                    </div>
                  </div>
                  <div className="bg-ivory rounded-xl p-5">
                    <div className="font-semibold mb-1">Mathematics</div>
                    <div className="text-sm text-gray-500">
                      Algebra, Calculus, Coordinate Geometry
                    </div>
                  </div>
                  <div className="bg-crimson/5 rounded-xl p-5 border border-crimson/10">
                    <div className="font-semibold mb-1 text-crimson flex items-center gap-2">
                      <Code size={16} /> Information Technology
                    </div>
                    <div className="text-sm text-gray-500">
                      Programming, Digital literacy & practical skills
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Arts Stream */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-crimson/10 flex items-center justify-center">
                <Landmark className="text-crimson" size={24} />
              </div>
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold">
                  Arts Stream
                </h2>
                <p className="text-gray-500 text-sm">
                  Humanities & Social Sciences
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="p-6 md:p-8">
                <p className="text-gray-600 leading-relaxed mb-6">
                  The Arts stream builds critical thinking, communication, and
                  analytical skills. It prepares students for careers in Civil
                  Services, Law, Journalism, Education, Social Work, and higher
                  studies in Humanities.
                </p>

                <div className="flex items-start gap-3 bg-ivory rounded-xl p-5">
                  <BookOpen className="text-crimson shrink-0 mt-0.5" size={20} />
                  <div>
                    <div className="font-semibold mb-1">Core Focus Areas</div>
                    <div className="text-sm text-gray-500">
                      History, Political Science, Economics, Odia, English, and
                      other elective subjects as per CHSE curriculum.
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