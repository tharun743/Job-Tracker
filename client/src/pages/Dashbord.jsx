import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import "./Dashbord.css"; // import the new CSS file

const Dashboard = () => {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  const fetchJobs = async () => {
    try {
      const res = await API.get("/jobs");
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    await API.delete(`/jobs/${id}`);
    fetchJobs();
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const chartData = [
    { name: "Applied", value: jobs.filter((j) => j.status === "Applied").length },
    { name: "Interviewing", value: jobs.filter((j) => j.status === "Interviewing").length },
    { name: "Offered", value: jobs.filter((j) => j.status === "Offered").length },
    { name: "Rejected", value: jobs.filter((j) => j.status === "Rejected").length },
  ];

  const COLORS = ["#3498db", "#f1c40f", "#2ecc71", "#e74c3c"];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2 className="dashboard-title">Job Dashboard</h2>
        <div className="dashboard-actions">
          <button onClick={() => navigate("/add-job")} className="btn add-btn">
            Add Job
          </button>
          {/* <button onClick={logout} className="btn logout-btn">
            Logout
          </button> */}
        </div>
      </div>

      {/* Job List */}
      <div className="job-grid">
        {jobs.map((job) => (
          <div key={job._id} className="job-card">
            <h3 className="job-title">{job.title}</h3>
            <p className="job-info">
              {job.company} — {job.location}
            </p>
            <p className="job-status">
              Status: <b>{job.status}</b>
            </p>
            <div className="job-buttons">
              <button
                onClick={() => navigate(`/add-job?id=${job._id}`)}
                className="btn edit-btn"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(job._id)}
                className="btn delete-btn"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Analytics */}
      <div className="chart-section">
        <PieChart width={400} height={300}>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
          >
            {chartData.map((_, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </div>
  );
};

export default Dashboard;
