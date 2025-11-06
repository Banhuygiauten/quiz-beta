import express from "express";
import {
  createQuestion,
  getQuestionsByQuiz,
  updateQuestion,
  deleteQuestion,
} from "../controller/Question.controller.js";
import { protectRoute } from "../middleware/Auth.middleware.js";

const router = express.Router();

router.post("/", protectRoute, createQuestion);

router.get("/quiz/:quizId", getQuestionsByQuiz);

router.put("/:id", protectRoute, updateQuestion);

router.delete("/:id", protectRoute, deleteQuestion);

export default router;
