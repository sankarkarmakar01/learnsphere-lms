const express = require("express");
const {
  createQuiz,
  getAllQuizzes,
  deleteQuiz,
} = require("../controllers/quiz.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const { publicRateLimiter, userRateLimiter } = require("../middlewares/rateLimit.middleware");
const { validateQuiz } = require("../middlewares/validation.middleware");
const router = express.Router();

router.post("/", authMiddleware, authMiddleware.authorize(["instructor", "admin"]), userRateLimiter, validateQuiz, createQuiz);
router.get("/", publicRateLimiter, getAllQuizzes);
router.delete("/:id", authMiddleware, authMiddleware.authorize(["instructor", "admin"]), userRateLimiter, deleteQuiz);

module.exports = router;
