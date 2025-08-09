const Job = require('../models/Job');

exports.getJobs = async (req, res) => {
  const { keyword, location } = req.query;
  const filter = {};
  if (keyword) filter.title = new RegExp(keyword, 'i');
  if (location) filter.location = new RegExp(location, 'i');

  const jobs = await Job.find(filter);
  res.json(jobs);
};

exports.createJob = async (req, res) => {
  const job = new Job(req.body);
  await job.save();
  res.status(201).json(job);
};

exports.updateJob = async (req, res) => {
  const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(job);
};

exports.deleteJob = async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ message: "Job deleted" });
};
