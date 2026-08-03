const express = require("express");
const router = express.Router();
const {
  createCompany,
  getCompanies,
  getCompanyById,
  updateCompany,
} = require("../controllers/companyController");
const { protect } = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.post("/", protect, checkRole("employer"), createCompany);
router.get("/", getCompanies);
router.get("/:id", getCompanyById);
router.put("/:id", protect, checkRole("employer"), upload.single("logo"), updateCompany);

module.exports = router;
