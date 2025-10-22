const Job = require("../models/jobModel");

// Create Job
exports.createJob = async (req, res) => {
  try {
    const { title, company, location, status } = req.body;
    const job = await Job.create({
      title,
      company,
      location,
      status,
      userId: req.user.id,
    });
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Jobs (User-Specific)
exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ userId: req.user.id });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Job
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Job
exports.deleteJob = async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Job deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
