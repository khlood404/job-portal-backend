const express = require("express");
const router = express.Router();
const {
  applyToJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");
const { protect } = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Nested under /api/jobs
router.post("/jobs/:id/apply", protect, checkRole("jobseeker"), upload.single("resume"), applyToJob);
router.get("/jobs/:id/applications", protect, checkRole("employer"), getJobApplications);

// Standalone /api/applications
router.get("/applications/my", protect, checkRole("jobseeker"), getMyApplications);
router.put("/applications/:id/status", protect, checkRole("employer"), updateApplicationStatus);

module.exports = router;
