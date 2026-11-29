// backend/config/db.js
const mongoose = require("mongoose");

// Cache the connection promise to reuse it across Vercel serverless invocations
let cachedPromise = null;

const connectDB = async () => {
  if (cachedPromise) return cachedPromise;

  cachedPromise = mongoose
    .connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    })
    .then((conn) => {
      console.log(`✅ MongoDB connected: ${conn.connection.host}`);
      return conn;
    })
    .catch((error) => {
      cachedPromise = null;
      console.error("❌ MongoDB connection error:", error.message);
      throw error;
    });

  return cachedPromise;
};

module.exports = connectDB;