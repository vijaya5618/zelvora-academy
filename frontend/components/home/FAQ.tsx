import SectionTitle from "@/components/ui/SectionTitle";

const faqs = [
  {
    question: "Who can join Zelvora Academy?",
    answer:
      "Anyone interested in learning software development, web development, or data science can join.",
  },
  {
    question: "Do I receive a certificate?",
    answer:
      "Yes. Students who successfully complete the programme will receive a certificate.",
  },
  {
    question: "Is there an internship?",
    answer:
      "Yes. Our programmes include a virtual internship with practical tasks.",
  },
  {
    question: "Are classes live or recorded?",
    answer:
      "It depends on your package. Standard includes recorded classes, while Premium includes one-to-one mentorship.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-slate-950 py-20">
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle
          subtitle="FAQ"
          title="Frequently Asked Questions"
          description="Find answers to the most common questions about our programmes."
        />

        <div className="space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6"
            >
              <h3 className="text-white text-lg font-semibold">
                {faq.question}
              </h3>

              <p className="text-gray-400 mt-3">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}