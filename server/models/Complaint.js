import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  status: { type: String, default: "Pending" },
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Complaint", complaintSchema);