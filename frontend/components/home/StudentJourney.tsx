import SectionTitle from "@/components/ui/SectionTitle";

const steps = [
  {
    number: "01",
    title: "Register",
    description: "Enroll in your preferred Zelvora Academy programme.",
  },
  {
    number: "02",
    title: "Learn",
    description: "Follow structured lessons, assignments, and mentor guidance.",
  },
  {
    number: "03",
    title: "Build",
    description: "Develop real-world projects and strengthen your portfolio.",
  },
  {
    number: "04",
    title: "Get Certified",
    description: "Complete the programme and earn your industry-ready certificate.",
  },
];

export default function StudentJourney() {
  return (
    <section id="internship" className="bg-slate-950 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <SectionTitle
          subtitle="Learning Journey"
          title="From Beginner to Job Ready"
          description="A structured roadmap that prepares you for internships and placements."
        />

        <div className="relative mt-16">

          {/* Desktop Timeline */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-slate-800 rounded-full">
            <div className="w-full h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">

            {steps.map((step) => (
              <div
                key={step.number}
                className="group text-center"
              >

                {/* Number Circle */}
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-slate-900 border-4 border-blue-500 text-3xl font-bold text-blue-400 shadow-lg shadow-blue-500/20 transition duration-300 group-hover:scale-110">
                  {step.number}
                </div>

                {/* Card */}
                <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 transition duration-300 group-hover:-translate-y-2 group-hover:border-blue-500">

                  <h3 className="text-2xl font-bold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-400">
                    {step.description}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}