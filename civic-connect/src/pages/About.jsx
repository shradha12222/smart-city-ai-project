import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />

      <div className="bg-slate-100 min-h-screen py-16 px-6">
        <div className="max-w-6xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-slate-800">
              About Smart India Civic Connect
            </h1>

            <p className="mt-4 text-lg text-gray-600">
              Building smarter communities through
              Artificial Intelligence and citizen participation.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-white p-8 rounded-xl shadow-md mb-8">
            <h2 className="text-3xl font-semibold mb-4 text-sky-600">
              Our Mission
            </h2>

            <p className="text-gray-700 leading-8">
              Smart India Civic Connect is an AI-powered platform
              designed to help citizens report civic issues such as
              damaged roads, drainage blockages, garbage accumulation,
              water leakage, and faulty street lights.
              Our goal is to bridge the gap between citizens and
              local authorities by making issue reporting faster,
              easier, and more transparent.
            </p>
          </div>

          {/* How It Works */}
          <div className="bg-white p-8 rounded-xl shadow-md mb-8">
            <h2 className="text-3xl font-semibold mb-6 text-sky-600">
              How It Works
            </h2>

            <div className="grid md:grid-cols-4 gap-6">

              <div className="text-center">
                <div className="text-5xl">📷</div>
                <h3 className="font-bold mt-3">
                  Upload Image
                </h3>
              </div>

              <div className="text-center">
                <div className="text-5xl">🤖</div>
                <h3 className="font-bold mt-3">
                  AI Analysis
                </h3>
              </div>

              <div className="text-center">
                <div className="text-5xl">📄</div>
                <h3 className="font-bold mt-3">
                  Generate Complaint
                </h3>
              </div>

              <div className="text-center">
                <div className="text-5xl">🏛️</div>
                <h3 className="font-bold mt-3">
                  Notify Authority
                </h3>
              </div>

            </div>
          </div>

          {/* Features */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-3xl font-semibold mb-6 text-sky-600">
              Key Features
            </h2>

            <ul className="space-y-4 text-gray-700">
              <li>✅ AI-powered image analysis</li>
              <li>✅ Automatic issue classification</li>
              <li>✅ Complaint letter generation</li>
              <li>✅ Complaint tracking dashboard</li>
              <li>✅ Smart chatbot assistance</li>
              <li>✅ FAQ support system</li>
              <li>✅ Citizen-government connectivity</li>
            </ul>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default About;