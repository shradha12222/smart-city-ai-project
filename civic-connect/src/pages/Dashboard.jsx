import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <nav className="bg-slate-900 text-white px-8 py-4 flex justify-between items-center">

        <div>
          <h1 className="text-2xl font-bold">
            Smart India
          </h1>
          <p className="text-xs text-sky-400">
            Civic Connect
          </p>
        </div>

        <ul className="flex gap-6 items-center">

          <li>
            <Link
              to="/dashboard"
              className="hover:text-sky-400"
            >
              Dashboard
            </Link>
          </li>

          <li>
            <Link
              to="/report"
              className="hover:text-sky-400"
            >
              Report Issue
            </Link>
          </li>

          <li>
            <Link
              to="/complaints"
              className="hover:text-sky-400"
            >
              My Complaints
            </Link>
          </li>

      

          <li>
            <Link
              to="/profile"
              className="hover:text-sky-400"
            >
              Profile
            </Link>
          </li>

          <li>
            <button className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600">
              Logout
            </button>
          </li>

        </ul>

      </nav>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto p-8">

        <h1 className="text-4xl font-bold text-slate-800 mb-8">
          Welcome Back 👋
        </h1>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-semibold">
              Total Complaints
            </h2>

            <p className="text-4xl font-bold text-sky-600 mt-3">
              12
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-semibold">
              Pending
            </h2>

            <p className="text-4xl font-bold text-yellow-500 mt-3">
              5
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-semibold">
              Resolved
            </h2>

            <p className="text-4xl font-bold text-green-500 mt-3">
              7
            </p>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="mt-10">

          <h2 className="text-2xl font-bold mb-6">
            Quick Actions
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold">
                📷 Report New Issue
              </h3>

              <p className="mt-2 text-gray-600">
                Upload a photo and let AI analyze
                the civic issue.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold">
                🤖 Ask AI Assistant
              </h3>

              <p className="mt-2 text-gray-600">
                Get help regarding complaints,
                reporting process and civic issues.
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;