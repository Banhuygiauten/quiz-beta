import express from "express";
import {
  signup,
  login,
  logout,
  checkAuth,
} from "../controller/Auth.controller.js";
import { protectRoute } from "../middleware/Auth.middleware.js";

const router = express.Router();

// Đăng ký
router.post("/signup", signup);

// Đăng nhập
router.post("/login", login);

// Đăng xuất
router.post("/logout", logout);

// Kiểm tra đăng nhập
router.get("/check", protectRoute, checkAuth);

router.get("/me", protectRoute, (req, res) => {
  res.status(200).json({ success: true, user: req.user });
});
export default router;
