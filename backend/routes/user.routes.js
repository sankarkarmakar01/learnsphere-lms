const express = require("express");
const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/user.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const { userRateLimiter } = require("../middlewares/rateLimit.middleware");
const router = express.Router();

router.get("/getallusers", authMiddleware, authMiddleware.authorize(["admin"]), userRateLimiter, getAllUsers);
router.get("/getoneuser/:id", authMiddleware, authMiddleware.authorize(["admin"]), userRateLimiter, getUserById);
router.put("/updateuser/:id", authMiddleware, authMiddleware.authorize(["admin"]), userRateLimiter, updateUser);
router.delete("/deleteuser/:id", authMiddleware, authMiddleware.authorize(["admin"]), userRateLimiter, deleteUser);

module.exports = router;
