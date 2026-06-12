function MyComplaints() {
  const complaints = [
    {
      id: 1,
      issue: "Pothole",
      severity: "High",
      status: "Pending",
      date: "09-06-2026",
    },
    {
      id: 2,
      issue: "Street Light",
      severity: "Medium",
      status: "Resolved",
      date: "08-06-2026",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-10">
      <h1 className="text-3xl font-bold mb-8">
        My Complaints
      </h1>

      <div className="space-y-4">
        {complaints.map((complaint) => (
          <div
            key={complaint.id}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h2 className="text-xl font-semibold">
              {complaint.issue}
            </h2>

            <p>
              Severity: {complaint.severity}
            </p>

            <p>
              Status: {complaint.status}
            </p>

            <p>
              Date: {complaint.date}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyComplaints;