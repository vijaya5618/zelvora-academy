import SectionTitle from "@/components/ui/SectionTitle";

const plans = [
  {
    name: "Basic",
    price: "₹1,499",
    popular: true,
    description:
      "Perfect for beginners starting their software engineering journey.",
    features: [
      "Software Engineer Trainee Programme",
      "Study Notes & Resources",
      "Self-Paced Virtual Internship",
      "Certificate of Completion",
    ],
  },
  {
    name: "Standard",
    price: "₹2,999",
    popular: false,
    description:
      "Our most popular plan for students preparing for placements.",
    features: [
      "Everything in Basic",
      "Recorded Video Classes",
      "Projects & Internship",
      "Certificate",
    ],
  },
  {
    name: "Premium",
    price: "₹5,999",
    popular: false,
    description:
      "Complete mentorship with placement-focused guidance.",
    features: [
      "Everything in Standard",
      "1-to-1 Mentorship",
      "6-Month Programme",
      "Placement Assistance",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-slate-950 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <SectionTitle
          subtitle="Pricing"
          title="Choose Your Learning Plan"
          description="Flexible plans designed for every stage of your learning journey."
        />

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl
              ${
                plan.popular
                  ? "border-blue-500 bg-slate-900 shadow-blue-600/20 shadow-xl scale-105"
                  : "border-slate-800 bg-slate-900 hover:border-blue-500"
              }`}
            >

              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white">
                  ⭐ Most Popular
                </div>
              )}

              <h3 className="text-3xl font-bold text-white">
                {plan.name}
              </h3>

              <p className="mt-3 text-slate-400 leading-7">
                {plan.description}
              </p>

              <div className="my-8">
                <span className="text-5xl font-bold text-blue-400">
                  {plan.price}
                </span>
              </div>

              <ul className="space-y-4 text-slate-300">

                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className="text-green-400">✔</span>
                    {feature}
                  </li>
                ))}

              </ul>

              <button
                className={`mt-10 w-full rounded-xl py-4 font-semibold transition duration-300
                ${
                  plan.popular
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-slate-800 hover:bg-blue-600"
                }`}
              >
                Enroll Now
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}