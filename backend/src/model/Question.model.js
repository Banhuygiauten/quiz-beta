import mongoose from "mongoose";

const optionSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
    },
    isCorrect: {
      type: Boolean,
      required: true,
    },
  },
  { _id: false }
);

const questionSchema = new mongoose.Schema(
  {
    quizId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quiz",
      required: true,
    },
    type: {
      type: String,
      enum: ["multiple_choice", "true_false", "fill_blank"],
      required: true,
    },
    questionText: {
      type: String,
      required: true,
    },
    options: [optionSchema],
    points: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

const Question = mongoose.model("Question", questionSchema);

export default Question;
