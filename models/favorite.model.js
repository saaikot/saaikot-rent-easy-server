// backend/models/favorite.model.js
const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema(
  {
    customerId: { type: String, required: true, index: true },
    equipmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Equipment", required: true },
  },
  { timestamps: true }
);

// Prevent duplicate entries for the same customer and equipment
favoriteSchema.index({ customerId: 1, equipmentId: 1 }, { unique: true });

module.exports = mongoose.model("Favorite", favoriteSchema);