const userModel = require("../models/userModel");
const Chronicle = require("../models/chronicleModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const {
  sendVerificationEmail,
  sendPasswordResetEmail,
} = require("../utils/mailer");

const tokenLifetime = 24 * 60 * 60 * 1000;
const resetLifetime = 60 * 60 * 1000;

const createToken = () => crypto.randomBytes(32).toString("hex");

const hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

const startVerification = async (user) => {
  const token = createToken();
  user.emailVerificationToken = hashToken(token);
  user.emailVerificationExpires = new Date(Date.now() + tokenLifetime);
  await user.save();
  await sendVerificationEmail(user, token);
};

const startPasswordReset = async (user) => {
  const token = createToken();
  user.passwordResetToken = hashToken(token);
  user.passwordResetExpires = new Date(Date.now() + resetLifetime);
  await user.save();
  await sendPasswordResetEmail(user, token);
};

const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return res.status(400).json({ message: "All fields must be text" });
  }

  if (password.length < 8) {
    return res
      .status(400)
      .json({ message: "Password must be at least 8 characters" });
  }

  try {
    const existingUser = await userModel.findOne({
      email: email.trim().toLowerCase(),
    });

    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
    });

    try {
      await startVerification(newUser);
    } catch (err) {
      console.error("Verification email could not be sent:", err.message);
      await userModel.deleteOne({ _id: newUser._id });
      return res.status(503).json({
        message: "Could not send verification email. Please try again later.",
      });
    }

    return res.status(201).json({
      message:
        "User registered successfully. Check your email to verify your account.",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }

    return res.status(500).json({ message: "Registration failed" });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email ||
    !password
  ) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const user = await userModel
      .findOne({ email: email.trim().toLowerCase() })
      .select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (!user.isEmailVerified) {
      return res.status(403).json({
        message: "Please verify your email before logging in",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT, {
      expiresIn: "7d",
    });

    return res.status(200).json({ message: "Login successful", token });
  } catch (err) {
    return res.status(500).json({ message: "Login failed" });
  }
};

const verifyEmail = async (req, res) => {
  const { token } = req.query;

  if (typeof token !== "string" || !token) {
    return res.status(400).json({ message: "Verification token is required" });
  }

  try {
    const result = await userModel.updateOne(
      {
        emailVerificationToken: hashToken(token),
        emailVerificationExpires: { $gt: new Date() },
      },
      {
        $set: { isEmailVerified: true },
        $unset: { emailVerificationToken: 1, emailVerificationExpires: 1 },
      },
    );

    if (result.matchedCount === 0) {
      return res
        .status(400)
        .json({ message: "Invalid or expired verification link" });
    }

    return res.status(200).json({ message: "Email verified successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Could not verify email" });
  }
};

const resendVerification = async (req, res) => {
  const { email } = req.body;
  const message =
    "If an unverified account exists for this email, a verification link has been sent.";

  if (typeof email !== "string" || !email.trim()) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    const user = await userModel.findOne({
      email: email.trim().toLowerCase(),
    });

    if (user && !user.isEmailVerified) {
      try {
        await startVerification(user);
      } catch (err) {
        console.error("Verification email could not be sent:", err.message);
        return res
          .status(503)
          .json({ message: "Could not send verification email. Please try again later." });
      }
    }

    return res.status(200).json({ message });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Could not resend verification email" });
  }
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;
  const message =
    "If an account exists for this email, a password reset link has been sent.";

  if (typeof email !== "string" || !email.trim()) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    const user = await userModel.findOne({
      email: email.trim().toLowerCase(),
    });

    if (user) {
      try {
        await startPasswordReset(user);
      } catch (err) {
        console.error("Password reset email could not be sent:", err.message);
        return res
          .status(503)
          .json({ message: "Could not send password reset email. Please try again later." });
      }
    }

    return res.status(200).json({ message });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Could not send password reset email" });
  }
};

const resetPassword = async (req, res) => {
  const { token, password } = req.body;

  if (typeof token !== "string" || !token) {
    return res.status(400).json({ message: "Reset token is required" });
  }

  if (typeof password !== "string" || password.length < 8) {
    return res
      .status(400)
      .json({ message: "Password must be at least 8 characters" });
  }

  try {
    const result = await userModel.updateOne(
      {
        passwordResetToken: hashToken(token),
        passwordResetExpires: { $gt: new Date() },
      },
      {
        $set: { password: await bcrypt.hash(password, 12) },
        $unset: { passwordResetToken: 1, passwordResetExpires: 1 },
      },
    );

    if (result.matchedCount === 0) {
      return res.status(400).json({ message: "Invalid or expired reset link" });
    }

    return res.status(200).json({ message: "Password reset successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Could not reset password" });
  }
};

const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (
    typeof currentPassword !== "string" ||
    typeof newPassword !== "string" ||
    !currentPassword ||
    !newPassword
  ) {
    return res
      .status(400)
      .json({ message: "Current and new passwords are required" });
  }

  if (newPassword.length < 8) {
    return res
      .status(400)
      .json({ message: "Password must be at least 8 characters" });
  }

  try {
    const user = await userModel.findById(req.user.id).select("+password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Current password is incorrect" });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        message: "New password must be different from the current password",
      });
    }

    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();

    return res.status(200).json({ message: "Password changed successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Could not change password" });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ user });
  } catch (err) {
    return res.status(500).json({ message: "Could not load profile" });
  }
};

const deleteAccount = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await Chronicle.deleteMany({ user: user._id });
    await userModel.deleteOne({ _id: user._id });

    return res.status(200).json({ message: "Account deleted successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Could not delete account" });
  }
};

module.exports = {
  registerUser,
  loginUser,
  verifyEmail,
  resendVerification,
  forgotPassword,
  resetPassword,
  changePassword,
  getProfile,
  deleteAccount,
};
