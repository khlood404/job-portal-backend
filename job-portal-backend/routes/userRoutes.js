const express = require("express");
const router = express.Router();
const { getUserById, updateUser } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.get("/:id", getUserById);
router.put("/:id", protect, upload.single("profileImage"), updateUser);

module.exports = router;
