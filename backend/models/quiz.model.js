const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema(
  {
    instructor: {
      type: String,
      required: true,
    },
    question: {
      type: String,
      required: true,
    },
    options: {
      a: {
        type: String,
        required: true,
      },
      b: {
        type: String,
        required: true,
      },
      c: {
        type: String,
        required: true,
      },
      d: {
        type: String,
        required: true,
      },
    },
    correctAnswer: {
      type: String,
      required: true,
      enum: ["a", "b", "c", "d"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Quiz", quizSchema);
