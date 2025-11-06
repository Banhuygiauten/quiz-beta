import express from "express";
import { getLeaderboard } from "../controller/Leaderboard.controller.js";

const router = express.Router();

router.get("/:quizId", getLeaderboard);

export default router;
