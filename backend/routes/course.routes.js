const express = require("express");
const {
  createCourse,
  getAllCourses,
  deleteCourse,
} = require("../controllers/course.controller");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const upload = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "./uploads");
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const base = path.basename(file.originalname, ext).replace(/[^a-z0-9]/gi, "_").toLowerCase();
      cb(null, `${Date.now()}-${base}${ext}`);
    },
  }),
  limits: {
    fileSize: 50 * 1024 * 1024, //* 50MB limit
  },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();

    if (file.fieldname === "profileImage") {
      const allowedImageExts = [".jpg", ".jpeg", ".png", ".webp"];
      if (!allowedImageExts.includes(ext) || !file.mimetype.startsWith("image/")) {
        return cb(new Error("Profile image must be a valid image file (.jpg, .jpeg, .png, .webp)"));
      }
    }

    if (file.fieldname === "courseVideo") {
      const allowedVideoExts = [".mp4", ".mov", ".avi", ".mkv", ".webm"];
      if (!allowedVideoExts.includes(ext) || !file.mimetype.startsWith("video/")) {
        return cb(new Error("Course video must be a valid video file (.mp4, .mov, .avi, .mkv, .webm)"));
      }
    }
    cb(null, true);
  },
});

const authMiddleware = require("../middlewares/auth.middleware");
const { publicRateLimiter, userRateLimiter } = require("../middlewares/rateLimit.middleware");
const { validateCourse } = require("../middlewares/validation.middleware");

router.post(
  "/create-course",
  authMiddleware,
  authMiddleware.authorize(["instructor", "admin"]),
  userRateLimiter,
  (req, res, next) => {
    upload.fields([{ name: "profileImage" }, { name: "courseVideo" }])(
      req,
      res,
      (err) => {
        if (err instanceof multer.MulterError) {
          return res
            .status(400)
            .json({ message: "File upload error", error: err.message });
        } else if (err) {
          return res
            .status(400)
            .json({ message: "File upload error", error: err.message });
        }
        next();
      }
    );
  },
  validateCourse,
  createCourse
);

router.get("/courses", publicRateLimiter, getAllCourses);
router.delete("/delete-course/:id", authMiddleware, authMiddleware.authorize(["instructor", "admin"]), userRateLimiter, deleteCourse);

module.exports = router;
