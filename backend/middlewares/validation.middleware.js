const { body, validationResult } = require("express-validator");

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Validation failed",
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};

const validateSignup = [
  body("username")
    .isAlphanumeric()
    .withMessage("Username must be alphanumeric (letters and numbers only)")
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage("Username must be between 3 and 30 characters"),
  body("email")
    .isEmail()
    .withMessage("Must be a valid email address")
    .normalizeEmail()
    .isLength({ max: 100 })
    .withMessage("Email must not exceed 100 characters"),
  body("password")
    .isString()
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("role")
    .optional()
    .isIn(["student", "instructor", "admin"])
    .withMessage("Role must be either student, instructor, or admin"),
  handleValidationErrors,
];

const validateLogin = [
  body("email")
    .isEmail()
    .withMessage("Must be a valid email address")
    .normalizeEmail(),
  body("password")
    .notEmpty()
    .withMessage("Password is required"),
  handleValidationErrors,
];

const validateCourse = [
  body("title")
    .isString()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage("Title must be between 3 and 100 characters"),
  body("description")
    .isString()
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage("Description must be between 10 and 1000 characters"),
  body("price")
    .customSanitizer((value) => parseFloat(value))
    .isFloat({ min: 0 })
    .withMessage("Price must be a number greater than or equal to 0"),
  body("duration")
    .customSanitizer((value) => parseInt(value, 10))
    .isInt({ min: 1 })
    .withMessage("Duration must be an integer greater than or equal to 1"),
  body("category")
    .isString()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Category must be between 2 and 50 characters"),
  body("level")
    .optional()
    .isIn(["Beginner", "Intermediate", "Advanced"])
    .withMessage("Level must be Beginner, Intermediate, or Advanced"),
  handleValidationErrors,
];

const validateBlog = [
  body("title")
    .isString()
    .trim()
    .isLength({ min: 3, max: 150 })
    .withMessage("Title must be between 3 and 150 characters"),
  body("description")
    .isString()
    .trim()
    .isLength({ min: 10, max: 5000 })
    .withMessage("Description must be between 10 and 5000 characters"),
  body("category")
    .isString()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Category must be between 2 and 50 characters"),
  handleValidationErrors,
];

const validateQuiz = [
  body("question")
    .isString()
    .trim()
    .isLength({ min: 5, max: 500 })
    .withMessage("Question must be between 5 and 500 characters"),
  body("options")
    .isObject()
    .withMessage("Options must be an object"),
  body("options.a")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Option A is required"),
  body("options.b")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Option B is required"),
  body("options.c")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Option C is required"),
  body("options.d")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Option D is required"),
  body("correctAnswer")
    .isIn(["a", "b", "c", "d"])
    .withMessage("Correct answer must be one of a, b, c, or d"),
  handleValidationErrors,
];

module.exports = {
  validateSignup,
  validateLogin,
  validateCourse,
  validateBlog,
  validateQuiz,
};
