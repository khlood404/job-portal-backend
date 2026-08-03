const Application = require("../models/Application");
const Job = require("../models/Job");
const Notification = require("../models/Notification");

// @desc    Apply to a job
// @route   POST /api/jobs/:id/apply
// @access  Private (jobseeker only)
const applyToJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });

    if (job.status !== "open") {
      return res.status(400).json({ message: "This job is no longer accepting applications" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Resume file is required" });
    }

    const application = await Application.create({
      job: job._id,
      applicant: req.user._id,
      resume: `/uploads/${req.file.filename}`,
      coverLetter: req.body.coverLetter || "",
    });

    await Notification.create({
      user: job.postedBy,
      message: `New applicant for "${job.title}"`,
      type: "new_applicant",
      relatedJob: job._id,
    });

    res.status(201).json(application);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "You already applied to this job" });
    }
    next(error);
  }
};

// @desc    Get logged-in user's applications
// @route   GET /api/applications/my
// @access  Private (jobseeker)
const getMyApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate({
        path: "job",
        select: "title location jobType company",
        populate: { path: "company", select: "companyName logo" },
      })
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    next(error);
  }
};

// @desc    Get applicants for a specific job
// @route   GET /api/jobs/:id/applications
// @access  Private (employer, job owner only)
const getJobApplications = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });

    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to view these applications" });
    }

    const applications = await Application.find({ job: job._id })
      .populate("applicant", "name email phone skills resume")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    next(error);
  }
};

// @desc    Update application status
// @route   PUT /api/applications/:id/status
// @access  Private (employer, job owner only)
const updateApplicationStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ["pending", "reviewed", "accepted", "rejected"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const application = await Application.findById(req.params.id).populate("job");
    if (!application) return res.status(404).json({ message: "Application not found" });

    if (application.job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this application" });
    }

    application.status = status;
    await application.save();

    await Notification.create({
      user: application.applicant,
      message: `Your application for "${application.job.title}" is now ${status}`,
      type: "application_status",
      relatedJob: application.job._id,
    });

    res.json(application);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  applyToJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
};
