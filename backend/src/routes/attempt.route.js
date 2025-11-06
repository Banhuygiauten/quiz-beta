import express from "express";
import {
  submitAttempt,
  getUserAttempts,
  getAttemptById,
  deleteAttempt,
} from "../controller/attempt.controller.js";
import { protectRoute } from "../middleware/Auth.middleware.js";

const router = express.Router();

router.post("/", protectRoute, submitAttempt);
router.get("/", protectRoute, getUserAttempts);
router.get("/:attemptId", protectRoute, getAttemptById);
router.delete("/:attemptId", protectRoute, deleteAttempt);

export default router;
