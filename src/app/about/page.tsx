import { MapPin, Calendar, Users, Building2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-ivory">
      {/* Page Header */}
      <section className="bg-charcoal text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            About KEHSS
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Kendrapara Evening Higher Secondary School — a government-aided
            institution committed to quality education since 2001.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">
                  Our Story
                </h2>
                <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-4">
                  <p>
                    Established in <strong>2001</strong>, Kendrapara Evening
                    Higher Secondary School (KEHSS) has been serving the educational
                    needs of students in Kendrapara district for over two decades.
                  </p>
                  <p>
                    As a <strong>Government Aided</strong> institution under the
                    School & Mass Education Department, Government of Odisha, we
                    are affiliated to the Council of Higher Secondary Education
                    (CHSE), Odisha and offer Class 11 and Class 12 education.
                  </p>
                  <p>
                    Located in the heart of Kendrapara town at Kajala (College
                    Colony), the school provides a supportive environment for
                    students pursuing Science (PCM + Information Technology) and
                    Arts streams.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">
                  Vision & Mission
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-xl border border-gray-100">
                    <h3 className="font-semibold text-lg mb-2 text-crimson">
                      Vision
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      To nurture responsible, skilled, and confident young
                      citizens who contribute positively to society through
                      quality higher secondary education.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-gray-100">
                    <h3 className="font-semibold text-lg mb-2 text-crimson">
                      Mission
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      To provide accessible, affordable, and holistic education
                      that prepares students for higher studies and meaningful
                      careers.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
                <h3 className="font-serif font-bold text-lg">Quick Facts</h3>

                <div className="flex gap-3">
                  <Calendar className="text-crimson shrink-0" size={20} />
                  <div>
                    <div className="text-sm font-medium">Established</div>
                    <div className="text-gray-500 text-sm">2001</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Building2 className="text-crimson shrink-0" size={20} />
                  <div>
                    <div className="text-sm font-medium">Management</div>
                    <div className="text-gray-500 text-sm">
                      Government Aided (SME Dept)
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Users className="text-crimson shrink-0" size={20} />
                  <div>
                    <div className="text-sm font-medium">Type</div>
                    <div className="text-gray-500 text-sm">
                      Co-educational • Urban
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <MapPin className="text-crimson shrink-0" size={20} />
                  <div>
                    <div className="text-sm font-medium">Location</div>
                    <div className="text-gray-500 text-sm">
                      Kajala, Ward No. 05
                      <br />
                      Kendrapara, Odisha – 754211
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-crimson/5 rounded-xl p-6 border border-crimson/10">
                <div className="text-sm font-medium text-crimson mb-1">
                  UDISE Code
                </div>
                <div className="font-mono text-lg font-semibold">
                  21101002188
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}