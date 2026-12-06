// backend/middleware/auth.middleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const verifyToken = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.split(" ")[1] : null;
    
    if (!token || token === "undefined") {
      return res.status(401).json({ message: "No token provided" });
    }

    //  jsonwebtoken 
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    
    const user = await User.findOne({ email: decoded.email }).lean();
    if (!user) {
      return res.status(401).json({ message: "User not found in database" });
    }

    req.user = { 
      id: user._id.toString(), 
      role: user.role, 
      email: user.email, 
      name: user.name 
    };
    
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token", error: err.message });
  }
};

const verifyRenter = (req, res, next) => {
  if (req.user?.role !== "customer") return res.status(403).json({ message: "Customer access only" });
  next();
};

const verifyOwner = (req, res, next) => {
  if (req.user?.role !== "owner") return res.status(403).json({ message: "Owner access only" });
  next();
};

const verifyAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") return res.status(403).json({ message: "Admin access only" });
  next();
};

module.exports = { verifyToken, verifyRenter, verifyOwner, verifyAdmin };