import SectionTitle from "@/components/ui/SectionTitle";

const programs = [
  {
    title: "Software Engineer Trainee",
    duration: "6 Months",
    level: "Beginner",
    icon: "💻",
    description:
      "Master programming, web development, databases, Git, deployment, and industry-level projects.",
  },
  {
    title: "Data Science & AI",
    duration: "4 Months",
    level: "Intermediate",
    icon: "🤖",
    description:
      "Learn Python, Machine Learning, Data Analysis, AI fundamentals, and real-world datasets.",
  },
  {
    title: "Web Development",
    duration: "3 Months",
    level: "Beginner",
    icon: "🌐",
    description:
      "Build responsive websites using HTML, CSS, JavaScript, React, and Next.js.",
  },
];

export default function Programs() {
  return (
    <section id="programmes" className="bg-slate-950 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <SectionTitle
          subtitle="Our Programmes"
          title="Choose Your Learning Path"
          description="Industry-focused programmes designed to make you placement-ready."
        />

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          {programs.map((program) => (
            <div
              key={program.title}
              className="group relative rounded-3xl border border-slate-800 bg-slate-900 p-8 transition-all duration-300 hover:-translate-y-3 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-600/10"
            >

              {/* Icon */}
              <div className="text-5xl mb-6">
                {program.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white">
                {program.title}
              </h3>

              {/* Badges */}
              <div className="flex gap-3 mt-4">

                <span className="rounded-full bg-blue-600/20 px-4 py-1 text-sm text-blue-300">
                  {program.duration}
                </span>

                <span className="rounded-full bg-emerald-600/20 px-4 py-1 text-sm text-emerald-300">
                  {program.level}
                </span>

              </div>

              {/* Description */}
              <p className="mt-6 text-slate-400 leading-7">
                {program.description}
              </p>

              {/* Features */}
              <div className="mt-8 space-y-3 text-slate-300">

                <p>✅ Live Projects</p>
                <p>✅ Virtual Internship</p>
                <p>✅ Certificate</p>

              </div>

              {/* Button */}
              <button className="mt-10 w-full rounded-xl bg-blue-600 py-3 font-semibold transition duration-300 hover:bg-blue-700 hover:scale-[1.02]">
                Explore Programme →
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}