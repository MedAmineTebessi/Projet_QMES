const jwt = require("jsonwebtoken");
const User = require("../models/UserModel");

const authenticateUser = async (req, res, next) => {
  const token = req.headers["authorization"];

  console.log("token: ", token);
  if (!token) return res.status(401).send("Access denied");

  try {
    const { _id, passwordChangedAt } = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Find the user by id
    const user = await User.findById(_id);
    if (!user) {
      res.clearCookie("api_token");
      return res.status(401).send("Access denied - user not found");
    }

    // Check if password was changed after the token was issued
    if (user.passwordChangedAt && passwordChangedAt < user.passwordChangedAt) {
      res.clearCookie("api_token");
      return res.status(401).send("Access denied - password changed");
    }

    req.user = user;
    req.token = token;
    next();
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
};

module.exports = authenticateUser;
