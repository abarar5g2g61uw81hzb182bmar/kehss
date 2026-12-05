import { Library, Monitor, Droplets, Building } from "lucide-react";

export default function FacilitiesPage() {
  const facilities = [
    {
      icon: Building,
      title: "Classrooms",
      description: "Spacious classrooms for effective teaching and learning.",
    },
    {
      icon: Library,
      title: "Library & Book Bank",
      description:
        "Well-maintained library with book bank facility for students.",
    },
    {
      icon: Monitor,
      title: "Computer Lab",
      description:
        "Functional desktop computers supporting IT practical sessions.",
    },
    {
      icon: Droplets,
      title: "Basic Amenities",
      description:
        "Drinking water, handwash facilities, and separate toilets for boys and girls.",
    },
  ];

  return (
    <div className="bg-ivory">
      <section className="bg-charcoal text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Facilities
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Infrastructure and amenities available at Kendrapara Evening Higher
            Secondary School.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-crimson/10 flex items-center justify-center mb-4">
                  <item.icon className="text-crimson" size={24} />
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
            <h2 className="font-serif text-2xl font-bold mb-4">
              Infrastructure Overview
            </h2>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm text-gray-600">
              <li>• Government building</li>
              <li>• Multiple classrooms</li>
              <li>• Library + Book Bank</li>
              <li>• 7 functional desktops</li>
              <li>• Drinking water facility</li>
              <li>• Handwash facility</li>
              <li>• Separate toilets (Boys & Girls)</li>
              <li>• Co-educational campus</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}