const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const {
  dashboardController,
} = require("../controllers/dashboard.controller");
const { userRateLimiter } = require("../middlewares/rateLimit.middleware");
const router = express.Router();

router.get("/dashboard", authMiddleware, userRateLimiter, dashboardController);

module.exports = router;
