// Force Node.js to use Google's public DNS servers to resolve MongoDB Atlas SRV records
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const rentalBookingRoutes = require("./routes/rental-booking.routes");
const rentalFavoriteRoutes = require("./routes/rental-favorite.routes");
const rentalPaymentRoutes = require("./routes/rental-payment.routes");
const rentalAnalyticsRoutes = require("./routes/rental-analytics.routes");

// Import Routes
const equipmentRoutes = require("./routes/equipment.routes");
const rentalBookingRoutes = require("./routes/rental-booking.routes");

const app = express();

// CORS Configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    credentials: true,
  })
);

// Parse JSON bodies
app.use("/api/payments", rentalPaymentRoutes);

app.use(express.json());
// Health check route
app.get("/", async (req, res) => {
  try {
    await connectDB();
    res.json({ status: "ok", message: "RentEasy API is running and DB connected" });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Database connection failed" });
  }
});

// Mount Routes
app.use("/api/equipment", equipmentRoutes);
app.use("/api/bookings", rentalBookingRoutes);
app.use("/api/analytics", rentalAnalyticsRoutes);
app.use("/api/favorites", rentalFavoriteRoutes);
// Export the app for Vercel
module.exports = app;

// Only listen locally
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running locally on port ${PORT}`);
    });
  });
}
module.exports = app;

if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running locally on port ${PORT}`);
    });
  });
}