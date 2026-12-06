import { Library, Microscope, Monitor, Users, BookOpen, MapPin, Phone, Building2 } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

export default function FacilitiesPage() {
  const items = [
    { icon: Library, title: "Library", desc: "Reference books and study material for Class 11 & 12." },
    { icon: Microscope, title: "Science Labs", desc: "Physics and Chemistry practical facilities." },
    { icon: Monitor, title: "Computer Lab", desc: "IT and digital skills support for Science stream." },
    { icon: Users, title: "Classrooms", desc: "Spacious rooms for teaching and discussion." },
    { icon: BookOpen, title: "Study Spaces", desc: "Quiet areas for self-study and revision." },
    { icon: Building2, title: "Campus", desc: "Kajala, College Colony — central Kendrapara." },
    { icon: MapPin, title: "Location", desc: "Easy access from different parts of the town." },
    { icon: Phone, title: "Office Support", desc: "Admission and academic queries handled on campus." },
  ];

  return (
    <div>
      <section className="pt-14 sm:pt-20 pb-10 bg-gradient-to-b from-red-50/60 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <h1 className="font-display text-4xl sm:text-5xl tracking-tight text-neutral-900 mb-4">Facilities</h1>
            <p className="text-neutral-500 text-base sm:text-lg max-w-xl leading-relaxed">
              Infrastructure that supports learning at KEHSS.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {items.map((f, i) => (
              <FadeIn key={f.title} delay={i * 50}>
                <div className="h-full bg-white rounded-2xl p-6 border border-neutral-100 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                  <div className="w-11 h-11 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center mb-4">
                    <f.icon className="text-brand" size={20} strokeWidth={1.75} />
                  </div>
                  <h3 className="font-semibold text-neutral-900 mb-1.5">{f.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
