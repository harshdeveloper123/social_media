const { loginService } = require("../services/loginService");
const ErrorResponse = require("../utils/errorRes");

exports.loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    const result = await loginService(username, password);

    res.status(200).json(result);

  } catch (error) {
    if (error instanceof ErrorResponse) {
      return res.status(error.statusCode).json({ message: error.message });
    }

    console.error("Login Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
