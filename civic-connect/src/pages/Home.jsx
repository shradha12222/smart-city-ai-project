import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function Home() {
  return (
    <>
      <Navbar />

      <section className="bg-slate-100 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center gap-10">

          <div className="flex-1">
            <h1 className="text-5xl font-bold text-slate-800">
              Empowering Citizens Through AI
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              Report road damage, drainage issues,
              garbage problems and street light failures
              with the help of Artificial Intelligence.
            </p>

            <button className="mt-6 bg-sky-600 text-white px-6 py-3 rounded-lg">
              Report Issue
            </button>
          </div>

          <div className="flex-1">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
              alt="Smart City"
              className="rounded-xl shadow-lg"
            />
          </div>

        </div>
      </section>
      <Footer />
    </>
  );
}

export default Home;