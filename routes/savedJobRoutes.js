const express = require("express");
const router = express.Router();
const { saveJob, unsaveJob, getMySavedJobs } = require("../controllers/savedJobController");
const { protect } = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");

router.post("/:jobId", protect, checkRole("jobseeker"), saveJob);
router.delete("/:jobId", protect, checkRole("jobseeker"), unsaveJob);
router.get("/my", protect, checkRole("jobseeker"), getMySavedJobs);

module.exports = router;
