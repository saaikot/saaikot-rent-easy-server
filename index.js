// server/index.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Routes
const userRoutes = require("./routes/user.routes");
const equipmentRoutes = require("./routes/equipment.routes");
const rentalBookingRoutes = require("./routes/rental-booking.routes");
const rentalFavoriteRoutes = require("./routes/rental-favorite.routes");
const rentalPaymentRoutes = require("./routes/rental-payment.routes");
const rentalAnalyticsRoutes = require("./routes/rental-analytics.routes");

const app = express();

// 👇 CORS Configuration (Fixed for Vercel Live & Localhost)
app.use(
  cors({
    origin: [
      "https://saaikot-rent-easy-client.vercel.app",
      "http://localhost:3001"
    ],
    credentials: true,
  })
);

// ⚠️ Payment routes must be mounted BEFORE express.json()
app.use("/api/payments", rentalPaymentRoutes);

// Parse JSON bodies
app.use(express.json());

// Database Connection Middleware
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    return res.status(500).json({ error: "Database connection failed" });
  }
});

// Health check route
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "RentEasy API is running" });
});

// Mount other routes
app.use("/api/users", userRoutes);
app.use("/api/equipment", equipmentRoutes);
app.use("/api/bookings", rentalBookingRoutes);
app.use("/api/favorites", rentalFavoriteRoutes);
app.use("/api/analytics", rentalAnalyticsRoutes);

// Export for Vercel Serverless
module.exports = app;

// Local server listener
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`🚀 Local server on port ${PORT}`));
}