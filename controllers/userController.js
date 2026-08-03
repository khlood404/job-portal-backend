const User = require("../models/User");

// @desc    Get user profile by id
// @route   GET /api/users/:id
// @access  Public
const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    next(error);
  }
};

// @desc    Update own profile
// @route   PUT /api/users/:id
// @access  Private (owner only)
const updateUser = async (req, res, next) => {
  try {
    if (req.user._id.toString() !== req.params.id) {
      return res.status(403).json({ message: "You can only update your own profile" });
    }

    const { name, phone, skills } = req.body;
    const updateData = { name, phone, skills };

    if (req.file) {
      updateData.profileImage = `/uploads/${req.file.filename}`;
    }

    const updatedUser = await User.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.json(updatedUser);
  } catch (error) {
    next(error);
  }
};

module.exports = { getUserById, updateUser };
