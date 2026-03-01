const { comparePassword, hashPassword } = require("../helpers/auth");
const User = require("../model/user");
const jwt = require("jsonwebtoken");

//Register Admin
const adminSignup = async (req, res) => {
  try {
    const { name, username, password } = req.body;

    // Check if user exists
    const adminExist = await User.findOne({ username });

    if (adminExist) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const adminUser = await User.create({
      name: name.trim(),
      username,
      password: hashedPassword,
    });

    // Success response (IMPORTANT: use 201)
    return res.status(201).json({
      success: true,
      message: "Registration successful",
      user: {
        id: adminUser._id,
        name: adminUser.name,
        username: adminUser.username,
      },
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    const adminUser = await User.findOne({ username });

    // User not found
    if (!adminUser) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    // Check password
    const isCorrectPassword = await comparePassword(
      password,
      adminUser.password,
    );

    if (!isCorrectPassword) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Generate token
    const token = jwt.sign(
      {
        id: adminUser._id,
        username: adminUser.username,
        name: adminUser.name,
        role: adminUser.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    // Send cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true in production (HTTPS)
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    // Success response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: adminUser._id,
        name: adminUser.name,
        username: adminUser.username,
        role: adminUser.role,
      },
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const adminLogout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true in production (HTTPS)
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Logout failed",
    });
  }
};

module.exports = {
  adminLogin,
  adminSignup,
  adminLogout,
};
