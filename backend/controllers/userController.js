const User = require("../models/User");

// backend/controllers/userController.js

// @desc Get user profile
// @route GET /api/users/profile
// @desc Get user profile
// @route GET /api/users/profile
const getUserProfile = async (req, res) => {
  try {
    // Always fetch from DB to ensure latest + full doc
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    console.log("ERROR :: userController :: getUserProfile :: Error", error);
    res
      .status(500)
      .json({ message: "Error fetching profile", error: error.message });
  }
};


// @desc Update user profile
// @route PUT /api/users/profile
const updateUserProfile = async (req, res) => {
  try {
    const updates = { ...req.body };
    console.log("User Controller :: updateUserProfile :: Data", updates);

    // Load fresh user with password field (for password check)
    const user = await User.findById(req.user._id).select("+password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ---------- 1) Handle password change (if requested) ----------
    if (updates.updatePassword && updates.currentPassword && updates.newPassword) {
      const isMatch = await user.matchPassword(updates.currentPassword);

      if (!isMatch) {
        return res.status(400).json({
          message: "Current password is incorrect",
        });
      }

      // Update password (pre-save hook will hash)
      user.password = updates.newPassword;

      // Remove password-related fields so they don't get set on the document
      delete updates.updatePassword;
      delete updates.currentPassword;
      delete updates.newPassword;
    }

    // ---------- 2) Handle other fields (firstName, lastName, profile...) ---------
    // Primitive fields
    if (typeof updates.firstName !== "undefined") {
      user.firstName = updates.firstName;
    }

    if (typeof updates.lastName !== "undefined") {
      user.lastName = updates.lastName;
    }

    // Nested profile fields
    if (updates.profile) {
      user.profile = {
        ...(user.profile || {}), // existing values
        ...updates.profile,      // new values
      };
    }

    // If you have any other top-level fields (e.g. avatar, username, etc.),
    // set them here similarly.

    await user.save();

    // Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;

    res.json(userResponse);
  } catch (error) {
    console.log("ERROR :: userController :: updateUserProfile :: Error", error);
    res.status(500).json({
      message: "Error updating profile",
      error: error.message,
    });
  }
};


module.exports = {
  getUserProfile,
  updateUserProfile,
};