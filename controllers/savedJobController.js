const SavedJob = require("../models/SavedJob");

// @desc    Save a job
// @route   POST /api/saved-jobs/:jobId
// @access  Private (jobseeker)
const saveJob = async (req, res, next) => {
  try {
    const saved = await SavedJob.create({ user: req.user._id, job: req.params.jobId });
    res.status(201).json(saved);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Job already saved" });
    }
    next(error);
  }
};

// @desc    Unsave a job
// @route   DELETE /api/saved-jobs/:jobId
// @access  Private (jobseeker)
const unsaveJob = async (req, res, next) => {
  try {
    await SavedJob.findOneAndDelete({ user: req.user._id, job: req.params.jobId });
    res.json({ message: "Job removed from saved list" });
  } catch (error) {
    next(error);
  }
};

// @desc    Get my saved jobs
// @route   GET /api/saved-jobs/my
// @access  Private (jobseeker)
const getMySavedJobs = async (req, res, next) => {
  try {
    const savedJobs = await SavedJob.find({ user: req.user._id }).populate({
      path: "job",
      populate: { path: "company", select: "companyName logo" },
    });
    res.json(savedJobs);
  } catch (error) {
    next(error);
  }
};

module.exports = { saveJob, unsaveJob, getMySavedJobs };
