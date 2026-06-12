import { useState } from "react";

function Profile() {
  const [user] = useState({
    name: "Shradha",
    email: "shradha@gmail.com",
    city: "Pune",
    complaints: 12,
    resolved: 7,
    pending: 5,
  });

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-4xl mx-auto">

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">

          <div className="flex flex-col items-center">

            <img
              src="https://ui-avatars.com/api/?name=Shradha&background=0284c7&color=fff&size=200"
              alt="Profile"
              className="w-32 h-32 rounded-full border-4 border-sky-500"
            />

            <h1 className="text-3xl font-bold mt-4">
              {user.name}
            </h1>

            <p className="text-gray-600">
              {user.email}
            </p>

            <p className="text-gray-500 mt-1">
              📍 {user.city}
            </p>

          </div>

        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-semibold">
              Total Complaints
            </h2>

            <p className="text-4xl font-bold text-sky-600 mt-3">
              {user.complaints}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-semibold">
              Resolved
            </h2>

            <p className="text-4xl font-bold text-green-600 mt-3">
              {user.resolved}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-semibold">
              Pending
            </h2>

            <p className="text-4xl font-bold text-yellow-500 mt-3">
              {user.pending}
            </p>
          </div>

        </div>

        {/* Account Details */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">

          <h2 className="text-2xl font-bold mb-6">
            Account Details
          </h2>

          <div className="space-y-4">

            <div>
              <label className="font-semibold">
                Full Name
              </label>

              <input
                type="text"
                value={user.name}
                readOnly
                className="w-full mt-2 border p-3 rounded-lg bg-gray-100"
              />
            </div>

            <div>
              <label className="font-semibold">
                Email
              </label>

              <input
                type="email"
                value={user.email}
                readOnly
                className="w-full mt-2 border p-3 rounded-lg bg-gray-100"
              />
            </div>

            <div>
              <label className="font-semibold">
                City
              </label>

              <input
                type="text"
                value={user.city}
                readOnly
                className="w-full mt-2 border p-3 rounded-lg bg-gray-100"
              />
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;