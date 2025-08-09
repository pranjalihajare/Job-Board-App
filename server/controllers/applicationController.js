const Application = require('../models/Application');

exports.applyToJob = async (req, res) => {
  const application = new Application({
    ...req.body,
    jobId: req.params.jobId
  });
  await application.save();
  res.status(201).json(application);
};
