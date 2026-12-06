// backend/index.js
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
const { stripeWebhook } = require("./controllers/rental-payment.controller");

const app = express();

app.use(
  cors({
    origin: [
      "https://saaikot-rent-easy-client.vercel.app",
      "http://localhost:3001",
      "http://localhost:3000"
    ],
    credentials: true,
  })
);

// 👇 ১. Stripe Webhook MUST be before express.json()
app.post("/api/payments/webhook", express.raw({ type: "application/json" }), stripeWebhook);

// 👇 ২. JSON Parser for other routes
app.use(express.json());

// 👇 ৩. Database Connection Middleware (Must be before other routes)
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    return res.status(500).json({ error: "Database connection failed" });
  }
});

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "RentEasy API is running" });
});

// 👇 ৪. Mount Routes (Payment routes without webhook)
app.use("/api/payments", rentalPaymentRoutes);
app.use("/api/users", userRoutes);
app.use("/api/equipment", equipmentRoutes);
app.use("/api/bookings", rentalBookingRoutes);
app.use("/api/favorites", rentalFavoriteRoutes);
app.use("/api/analytics", rentalAnalyticsRoutes);

module.exports = app;

if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`🚀 Local server on port ${PORT}`));
}