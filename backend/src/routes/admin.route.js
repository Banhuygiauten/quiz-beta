import express from "express";
import { getStats } from "../controllers/admin.controller.js";
import { protectRoute, adminOnly } from "../middleware/Auth.middleware.js";

const router = express.Router();

router.get("/stats", protectRoute, adminOnly, getStats);

export default router;
