const User = require("../models/user_model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const ErrorResponse = require("../utils/errorRes");

exports.loginService = async (username, password) => {
  if (!username || !password) {
    throw new ErrorResponse("Username and password are required", 400);
  }

  const user = await User.findOne({ username, isDeleted:false });
  if (!user) {
    throw new ErrorResponse("User not found", 404);
  }
//   if (user.isDeleted) {
//   throw new ErrorResponse("Account has been deleted", 403);
// }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new ErrorResponse("Invalid credentials", 401);
  }

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );

  return {
    message: "Login successful",
    token,
    user: {
      id: user._id,
      username: user.username,
      createdAt: user.createdAt,
    },
  };
};
