// backend/models/user.model.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
   
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    emailVerified: { type: Boolean, default: false },
    image: { type: String, default: "" },
    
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
    strict: false, 
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);