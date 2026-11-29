// backend/routes/rental-payment.routes.js
const express = require("express");
const { createCheckoutSession, stripeWebhook, verifyPayment } = require("../controllers/rental-payment.controller");
const { verifyToken, verifyRenter } = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/webhook", express.raw({ type: "application/json" }), stripeWebhook);
router.post("/create-checkout-session", verifyToken, verifyRenter, createCheckoutSession);
router.post("/verify/:sessionId", verifyToken, verifyRenter, verifyPayment);

module.exports = router;