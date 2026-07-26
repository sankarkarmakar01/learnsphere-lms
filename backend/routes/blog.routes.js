const express = require("express");
const {
  createBlog,
  getAllBlogs,
  getBlogById,
  deleteBlog,
} = require("../controllers/blog.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const { publicRateLimiter, userRateLimiter } = require("../middlewares/rateLimit.middleware");
const { validateBlog } = require("../middlewares/validation.middleware");
const router = express.Router();

router.post("/", authMiddleware, authMiddleware.authorize(["instructor", "admin"]), userRateLimiter, validateBlog, createBlog);
router.get("/", publicRateLimiter, getAllBlogs);
router.get("/:id", publicRateLimiter, getBlogById);
router.delete("/:id", authMiddleware, authMiddleware.authorize(["instructor", "admin"]), userRateLimiter, deleteBlog);

module.exports = router;
