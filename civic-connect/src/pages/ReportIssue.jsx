import { useState } from "react";
import { addComplaint } from "../api/complaintApi";

function ReportIssue() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    image: null,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", form.title);
    data.append("description", form.description);
    data.append("location", form.location);
    data.append("image", form.image);

    try {
      const res = await addComplaint(data);
      console.log("Success:", res.data);
      alert("Complaint submitted!");
    } catch (err) {
      console.log(err);
      alert("Error submitting complaint");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" onChange={handleChange} placeholder="Title" />
      <input name="location" onChange={handleChange} placeholder="Location" />
      <textarea name="description" onChange={handleChange} placeholder="Description" />

      <input type="file" onChange={handleFile} />

      <button type="submit">Submit</button>
    </form>
  );
}

export default ReportIssue;