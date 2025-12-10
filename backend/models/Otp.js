const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema(
  {
    email: { type: String, required: true },
    otpHash: { type: String, required: true },
    expiresAt: { type: Date, required: true },
    verified: { type: Boolean, default: false },
    resetToken: { type: String, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Otp", otpSchema);
