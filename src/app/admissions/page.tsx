import { ExternalLink, FileText, CheckCircle2 } from "lucide-react";

export default function AdmissionsPage() {
  return (
    <div className="bg-ivory">
      <section className="bg-charcoal text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Admissions
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Join Kendrapara Evening Higher Secondary School for Class 11 & 12.
            Admissions are conducted through the SAMS Odisha portal.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
                <h2 className="font-serif text-2xl font-bold mb-4">
                  How to Apply
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Admissions to Higher Secondary Schools in Odisha (including
                  KEHSS) are managed centrally through the Student Academic
                  Management System (SAMS) portal of the Government of Odisha.
                </p>

                <div className="space-y-4">
                  <div className="flex gap-3">
                    <CheckCircle2 className="text-crimson shrink-0 mt-0.5" size={20} />
                    <div>
                      <div className="font-medium">Step 1 — Common Application Form</div>
                      <div className="text-sm text-gray-500">
                        Fill the CAF online on the SAMS Odisha website during
                        the announced admission window.
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="text-crimson shrink-0 mt-0.5" size={20} />
                    <div>
                      <div className="font-medium">Step 2 — Choice Filling</div>
                      <div className="text-sm text-gray-500">
                        Select Kendrapara Evening Higher Secondary School and
                        preferred stream (Science / Arts).
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="text-crimson shrink-0 mt-0.5" size={20} />
                    <div>
                      <div className="font-medium">Step 3 — Merit & Selection</div>
                      <div className="text-sm text-gray-500">
                        Selection is based on Class 10 marks and reservation
                        norms as per government guidelines.
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="text-crimson shrink-0 mt-0.5" size={20} />
                    <div>
                      <div className="font-medium">Step 4 — Document Verification</div>
                      <div className="text-sm text-gray-500">
                        Report to the school with required documents for final
                        admission.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
                <h2 className="font-serif text-2xl font-bold mb-4">
                  Documents Required
                </h2>
                <ul className="grid sm:grid-cols-2 gap-3 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <FileText size={16} className="text-crimson" />
                    Class 10 Mark Sheet
                  </li>
                  <li className="flex items-center gap-2">
                    <FileText size={16} className="text-crimson" />
                    Class 10 Pass Certificate
                  </li>
                  <li className="flex items-center gap-2">
                    <FileText size={16} className="text-crimson" />
                    Transfer Certificate
                  </li>
                  <li className="flex items-center gap-2">
                    <FileText size={16} className="text-crimson" />
                    Conduct Certificate
                  </li>
                  <li className="flex items-center gap-2">
                    <FileText size={16} className="text-crimson" />
                    Caste Certificate (if applicable)
                  </li>
                  <li className="flex items-center gap-2">
                    <FileText size={16} className="text-crimson" />
                    Passport size photographs
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-crimson text-white rounded-2xl p-6 md:p-8">
                <h3 className="font-serif text-xl font-bold mb-3">
                  Official Portal
                </h3>
                <p className="text-white/90 text-sm mb-5 leading-relaxed">
                  All applications must be submitted through the official SAMS
                  Odisha portal.
                </p>
                <a
                  href="https://hss.samsodisha.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-crimson font-medium rounded-lg hover:bg-gray-100 transition-colors text-sm"
                >
                  Visit SAMS Portal
                  <ExternalLink size={16} />
                </a>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-semibold mb-3">Need Help?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  For admission related queries, contact the school office during
                  working hours.
                </p>
                <div className="text-sm">
                  <div className="font-medium">Phone</div>
                  <div className="text-gray-500">06727-233306</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}