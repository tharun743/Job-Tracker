import React, { useState } from "react";
import API from "../api";
import "./Addjob.css";
import { useNavigate } from "react-router-dom";

const AddJob = () => {
  const [form, setForm] = useState({
    title: "",
    company: "",
    status: "",
    type: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login first!");
        navigate("/login");
        return;
      }

      const res = await API.post("/jobs", form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Job added successfully!");
      setForm({ title: "", company: "", status: "", type: "" });
      navigate("/dashbord");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to add job");
    }
  };

  return (
    <div className="addjob-container">
      <div className="addjob-box">
        <h2 className="addjob-title">Add New Job</h2>

        <form className="addjob-form" onSubmit={handleSubmit}>
          <input
            name="company"
            placeholder="Company Name"
            value={form.company}
            onChange={handleChange}
            className="addjob-input"
            required
          />
          <input
            name="title"
            placeholder="Job Title"
            value={form.title}
            onChange={handleChange}
            className="addjob-input"
            required
          />
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="addjob-input"
            required
          >
            <option value="">Select Status</option>
            <option value="Applied">Applied</option>
            <option value="Interviewing">Interviewing</option>
            <option value="Offered">Offered</option>
            <option value="Rejected">Rejected</option>
          </select>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="addjob-input"
            required
          >
            <option value="">Select Job Type</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Remote">Remote</option>
          </select>

          <button type="submit" className="addjob-btn">
            Add Job
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddJob;
