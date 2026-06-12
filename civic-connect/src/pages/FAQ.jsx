import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function FAQ() {
  const faqs = [
    {
      question: "What is Smart India Civic Connect?",
      answer:
        "Smart India Civic Connect is an AI-powered platform that helps citizens report civic issues such as damaged roads, drainage problems, garbage accumulation, and faulty street lights."
    },
    {
      question: "How do I report an issue?",
      answer:
        "Simply log in, upload a photo of the issue, and provide a brief description. Our AI will analyze the problem and guide you through the next steps."
    },
    {
      question: "How does AI help in this platform?",
      answer:
        "AI analyzes uploaded images, identifies the type of issue, estimates its severity, and helps generate complaint letters when required."
    },
    {
      question: "Can I track my complaints?",
      answer:
        "Yes. Once a complaint is submitted, you can track its status through your dashboard."
    },
    {
      question: "Do I need an account?",
      answer:
        "Yes. Creating an account allows you to submit complaints, track their progress, and access personalized features."
    },
    {
      question: "What if the issue is minor?",
      answer:
        "For minor issues, the AI assistant may provide suggestions or guidance instead of generating a formal complaint."
    }
  ];

  return (
    <>
      <Navbar />

      <div className="bg-slate-100 min-h-screen py-16 px-6">
        <div className="max-w-4xl mx-auto">

          <h1 className="text-5xl font-bold text-center text-slate-800 mb-4">
            Frequently Asked Questions
          </h1>

          <p className="text-center text-gray-600 mb-12">
            Find answers to common questions about Smart India Civic Connect.
          </p>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md"
              >
                <h2 className="text-xl font-semibold text-sky-600">
                  {faq.question}
                </h2>

                <p className="mt-3 text-gray-700">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default FAQ;