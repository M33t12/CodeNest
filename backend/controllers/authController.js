// backend/controllers/authController.js
const User = require("../models/User.js");
const setAuthCookie = require("../utils/setAuthCookie.js");

const nodemailer = require("nodemailer");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const Otp = require("../models/Otp.js");


// @desc Register a new user
// @route POST /api/auth/register
const registerUser = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Please enter all fields" });
  }

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ firstName, lastName, email, password });

    if (user) {
      setAuthCookie(res, user._id);

      res.status(201).json({
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      });
    } else {
      res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error) {
    console.log("ERROR :: authController :: registerUser ::", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc Authenticate user & get token
// @route POST /api/auth/login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Please enter all fields" });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      // NOTE: Using status 401 (Unauthorized) or 400 (Bad Request) is often better here
      // to avoid leaking information about which users exist.
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (user && (await user.matchPassword(password))) {
      user.lastLoginAt = new Date();
      await user.save();

      setAuthCookie(res, user._id);

      res.json({
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      });
    } else {
      console.log("ERROR :: authController :: loginUser :: Invalid credentials ::");
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (error) {
    console.log("ERROR :: authController :: loginUser ::", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc Logout user / clear cookie
// @route POST /api/auth/logout
const logoutUser = (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out successfully" });
};



// Nodemailer transport
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify transporter configuration on startup
transporter.verify(function (error, success) {
  if (error) {
    console.error("❌ Email transporter configuration error:", error);
  } else {
    console.log("✅ Email server is ready to send messages");
  }
});

const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

// @desc Send OTP for password reset
// @route POST /api/auth/forgot-password
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    // Always respond success without revealing existence
    if (!user) {
      return res.status(200).json({ message: "OTP sent if account exists" });
    }

    await Otp.deleteMany({ email });

    const otp = generateOtp();
    const otpHash = await bcrypt.hash(otp, 10);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await Otp.create({ email, otpHash, expiresAt });

    await transporter.sendMail({
      from: `"CodeNest Support" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Password Reset OTP - CodeNest",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Password Reset Request</h2>
          <p>You requested to reset your password. Use the OTP below:</p>
          <div style="background-color: #f4f4f4; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 5px; margin: 20px 0;">
            ${otp}
          </div>
          <p style="color: #666;">This OTP will expire in <strong>5 minutes</strong>.</p>
          <p style="color: #666;">If you didn't request this, please ignore this email.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="color: #999; font-size: 12px;">CodeNest Support Team</p>
        </div>
      `
    });

    res.json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error("authController:: forgotPassword :: Forgot Password Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// @route POST /api/auth/verify-otp
const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
    }

    const record = await Otp.findOne({ email }).sort({ createdAt: -1 });

    if (!record) return res.status(400).json({ message: "OTP not found" });
    if (record.expiresAt < new Date())
      return res.status(400).json({ message: "OTP expired" });

    const isMatch = await bcrypt.compare(otp, record.otpHash);
    if (!isMatch) return res.status(400).json({ message: "Invalid OTP" });

    record.verified = true;
    const resetToken = crypto.randomBytes(32).toString("hex");
    record.resetToken = resetToken;
    await record.save();

    res.json({ message: "OTP verified", resetToken });
  } catch (error) {
    console.error("authController:: verifyOtp :: Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// @route POST /api/auth/reset-password
const resetPassword = async (req, res) => {
  try {
    const { email, resetToken, newPassword } = req.body;

    if (!email || !resetToken || !newPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const otpRecord = await Otp.findOne({ email, resetToken, verified: true });
    if (!otpRecord)
      return res.status(400).json({ message: "Invalid reset token" });

    if (otpRecord.expiresAt < new Date()) {
      return res.status(400).json({ message: "Reset token expired" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.password = newPassword;
    await user.save();

    await Otp.deleteMany({ email });

    res.json({ message: "Password updated successfully" });
  } catch (error) {
    console.error("authController:: resetPassword :: Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { 
  registerUser, 
  loginUser, 
  logoutUser, 
  forgotPassword, 
  verifyOtp, 
  resetPassword 
};