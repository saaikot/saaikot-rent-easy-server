// backend/models/user.model.js
const mongoose = require("mongoose");

// BetterAuth uses string IDs (not MongoDB ObjectIds), so _id is a String.
const userSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true }, 
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    emailVerified: { type: Boolean, default: false },
    image: { type: String, default: "" },
    
    // Custom fields
    role: {
      type: String,
      enum: ["customer", "owner", "admin"],
      default: "customer",
    },
    phone: { type: String, default: "" },
    address: { type: String, default: "" },
  },
  {
    collection: "user", 
    strict: false, // Allows BetterAuth to store extra internal fields
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);