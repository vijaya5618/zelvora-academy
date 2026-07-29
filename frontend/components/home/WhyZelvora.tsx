import SectionTitle from "@/components/ui/SectionTitle";

const features = [
  {
    icon: "📚",
    title: "Industry Curriculum",
    description:
      "Structured learning paths designed around modern software engineering and current industry practices.",
  },
  {
    icon: "💻",
    title: "Real-World Projects",
    description:
      "Build portfolio-ready applications using technologies that companies expect from developers.",
  },
  {
    icon: "🎓",
    title: "Internship & Certificate",
    description:
      "Gain practical experience through a virtual internship and earn a certificate upon successful completion.",
  },
  {
    icon: "👨‍🏫",
    title: "Mentor Guidance",
    description:
      "Learn with guidance, regular feedback, and support throughout your learning journey.",
  },
  {
    icon: "🚀",
    title: "Placement Focus",
    description:
      "Prepare for interviews with resume building, projects, and placement-oriented learning.",
  },
  {
    icon: "🌐",
    title: "Flexible Learning",
    description:
      "Study at your own pace with structured content that fits your schedule.",
  },
];

export default function WhyZelvora() {
  return (
    <section id="about" className="bg-slate-950 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <SectionTitle
          subtitle="Why Choose Zelvora?"
          title="Everything You Need to Become Job Ready"
          description="Designed to help students build practical skills, real projects, and confidence for their software engineering career."
        />

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-3xl border border-slate-800 bg-slate-900 p-8 transition-all duration-300 hover:-translate-y-3 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-600/10"
            >

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/20 text-3xl">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold text-white">
                {feature.title}
              </h3>

              <p className="mt-5 leading-7 text-slate-400">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}