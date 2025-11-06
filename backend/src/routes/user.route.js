import express from "express";
import { protectRoute } from "../middleware/Auth.middleware.js";
import {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getTopPlayers,
} from "../controller/User.controller.js";

const router = express.Router();

router.get("/", protectRoute, getUsers);
router.get("/:id", protectRoute, getUserById);
router.put("/:id", protectRoute, updateUser);
router.delete("/:id", protectRoute, deleteUser);
router.get("/top-players", protectRoute, getTopPlayers);

export default router;
