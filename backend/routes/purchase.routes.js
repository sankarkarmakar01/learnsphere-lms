const express = require("express");
const {
  createCheckoutSession,
  purchasedCourses,
  storePayment,
} = require("../controllers/purchase.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const { userRateLimiter } = require("../middlewares/rateLimit.middleware");
const router = express.Router();

router.post("/create-checkout-session", userRateLimiter, createCheckoutSession);
router.get("/purchased-courses", authMiddleware, userRateLimiter, purchasedCourses);
router.post("/store-payment", userRateLimiter, storePayment);

module.exports = router;
