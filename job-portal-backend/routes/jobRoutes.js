const express = require("express");
const router = express.Router();
const {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");
const { protect } = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");

router.post("/", protect, checkRole("employer"), createJob);
router.get("/", getJobs);
router.get("/:id", getJobById);
router.put("/:id", protect, checkRole("employer"), updateJob);
router.delete("/:id", protect, checkRole("employer"), deleteJob);

module.exports = router;
