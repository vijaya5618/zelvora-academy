import SectionTitle from "@/components/ui/SectionTitle";

const testimonials = [
  {
    name: "Rahul Kumar",
    role: "Software Engineer Trainee",
    feedback:
      "The projects and internship experience helped me build confidence and improve my development skills.",
  },
  {
    name: "Priya Sharma",
    role: "Data Science Student",
    feedback:
      "The learning material was easy to follow, and the practical assignments made a huge difference.",
  },
  {
    name: "Arjun Reddy",
    role: "Web Development Student",
    feedback:
      "I created my portfolio website and gained hands-on experience with React and Next.js.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <SectionTitle
          subtitle="Testimonials"
          title="What Our Students Say"
          description="Success stories from students who learned, built projects, and improved their skills with Zelvora Academy."
        />

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {testimonials.map((student) => (
            <div
              key={student.name}
              className="group rounded-3xl border border-slate-800 bg-slate-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10"
            >

              {/* Stars */}
              <div className="mb-5 text-yellow-400 text-xl">
                ⭐⭐⭐⭐⭐
              </div>

              {/* Quote */}
              <p className="text-slate-300 leading-8 italic">
                "{student.feedback}"
              </p>

              {/* Student */}
              <div className="mt-8 flex items-center gap-4">

                {/* Avatar */}
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                  {student.name.charAt(0)}
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {student.name}
                  </h3>

                  <p className="text-blue-400 text-sm">
                    {student.role}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}