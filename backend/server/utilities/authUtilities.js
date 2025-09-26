const jwt = require("jsonwebtoken");
const cookie = require("cookie");

const generateToken = (user) => {
  const payload = {
    _id: user._id,
    role: user.role, // Consider including roles if you need to enforce role-based access control
  };
  const options = {
    expiresIn: "1h", // Token expires in 1 hour
  };
  try {
    return jwt.sign(payload, process.env.JWT_SECRET, options);
  } catch (error) {
    console.error("Error generating JWT:", error);
    return null; // Handle errors appropriately in your application
  }
};

// Utility function to send user data response
const getUserDataResponse = async (user, token) => {
  if (!token) {
    token = generateToken(user); // Ensure token is generated if not passed
    if (!token) {
      throw new Error("Failed to generate token");
    }
  }

  return {
    user: user._id,
    api_token: token,
    firstname: user.firstname,
    lastname: user.lastname,
    email: user.email,
    role: user.role,
  };
};

// Function to set cookies securely

const setTokenCookie = (res, token) => {
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV !== "development", // Secure cookie in production
    sameSite: "strict", // Strict sameSite policy
    path: "/",
    maxAge: 3600, // 1 hour to match token expiry
  };
  res.setHeader(
    "Set-Cookie",
    cookie.serialize("api_token", token, cookieOptions)
  );
};
/*
const setTokenCookie = (res, token) => {
  // Define cookie options
  const cookieOptions = {
    httpOnly: true, // Prevents client-side JavaScript from accessing the cookie
    secure: process.env.NODE_ENV !== "development", // Use secure cookies in production
    sameSite: "strict", // Helps protect against CSRF attacks
    maxAge: 3600 * 1000, // Cookie expires in 1 hour (in milliseconds)
    path: "/", // Cookie available on all routes
  };

  res.setHeader("Set-Cookie", serialize("api_token", token, cookieOptions));
};*/

module.exports = {
  generateToken,
  getUserDataResponse,
  setTokenCookie,
};
