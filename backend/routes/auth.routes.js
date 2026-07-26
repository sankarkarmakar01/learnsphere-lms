const express = require("express");
const { signup, login } = require("../controllers/auth.controller");
const { authRateLimiter } = require("../middlewares/rateLimit.middleware");
const { validateSignup, validateLogin } = require("../middlewares/validation.middleware");
const router = express.Router();

router.post("/signup", authRateLimiter, validateSignup, signup);
router.post("/login", authRateLimiter, validateLogin, login);

module.exports = router;
