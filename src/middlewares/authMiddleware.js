const jwt = require("jsonwebtoken");
const User = require("../models/user_model");
const ErrorResponse = require("../utils/errorRes");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ErrorResponse("No token provided, access denied", 401);
    }

    const token = authHeader.replace("Bearer ", "");

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch user from DB
    const user = await User.findOne({
      _id: decoded.id,
      isDeleted: false,
    });

    if (!user) {
      throw new ErrorResponse(
        "User not found or account has been deleted",
        401
      );
    }

    // Attach full user object (not just token payload)
    req.user = user;

    next();
  } catch (error) {
    return res.status(error.statusCode || 401).json({
      success: false,
      message:
        error.message || "Invalid or expired token",
    });
  }
};

module.exports = authMiddleware;
