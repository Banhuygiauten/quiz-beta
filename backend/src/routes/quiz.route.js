import express from "express";
import {
  createQuiz,
  getQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz,
} from "../controller/Quiz.controller.js";
import { protectRoute } from "../middleware/Auth.middleware.js";

const router = express.Router();

// Public
router.get("/", getQuizzes);
router.get("/:id", getQuizById);

// Private
router.post("/", protectRoute, createQuiz);
router.put("/:id", protectRoute, updateQuiz);
router.delete("/:id", protectRoute, deleteQuiz);

export default router;
