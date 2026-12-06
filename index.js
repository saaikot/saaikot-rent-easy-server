// server/index.js
// Force Node.js to use Google's public DNS servers to resolve MongoDB Atlas SRV records
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Import Routes
const userRoutes = require("./routes/user.routes"); 
const equipmentRoutes = require("./routes/equipment.routes");
const rentalBookingRoutes = require("./routes/rental-booking.routes");
const rentalFavoriteRoutes = require("./routes/rental-favorite.routes");
const rentalPaymentRoutes = require("./routes/rental-payment.routes");
const rentalAnalyticsRoutes = require("./routes/rental-analytics.routes");

const app = express();

// CORS Configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    credentials: true,
  })
);

// Payment routes must be mounted BEFORE express.json() for Stripe Webhook
app.use("/api/payments", rentalPaymentRoutes);

// Parse JSON bodies (For all other routes)
app.use(express.json());

//  Global Database Connection Middleware (Vercel-এর জন্য খুব জরুরি)
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    res.status(503).json({ message: "Database unavailable" });
  }
});

// Health check route
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "RentEasy API is running and DB connected" });
});

// Mount Routes
app.use("/api/users", userRoutes);
app.use("/api/equipment", equipmentRoutes);
app.use("/api/bookings", rentalBookingRoutes);
app.use("/api/analytics", rentalAnalyticsRoutes);
app.use("/api/favorites", rentalFavoriteRoutes);

// 404 Not Found Handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

// Export the app for Vercel
module.exports = app;

//  Only listen locally (Not on Vercel)
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running locally on port ${PORT}`);
    });
  });
}