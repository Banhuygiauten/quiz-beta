import express from "express";
import User from "../model/User.model.js";
import Quiz from "../model/Quiz.model.js";
import Play from "../model/Play.model.js";
import { protectRoute } from "../middleware/Auth.middleware.js";

const router = express.Router();

// POST /api/plays - lưu kết quả quiz
router.post("/", protectRoute, async (req, res) => {
  const { quizId, score } = req.body;
  const userId = req.user._id; // từ protectRoute

  if (!quizId || score == null) {
    return res.status(400).json({ message: "Thiếu quizId hoặc score" });
  }

  try {
    const newPlay = await Play.create({ quizId, userId, score });
    res.status(201).json({ message: "Lưu điểm thành công", play: newPlay });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi khi lưu điểm" });
  }
});

// GET /api/admin/stats
router.get("/stats", protectRoute, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalQuizzes = await Quiz.countDocuments();
    const totalPlays = await Play.countDocuments();

    res.json({ totalUsers, totalQuizzes, totalPlays });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi khi lấy thống kê" });
  }
});

// GET /api/admin/stats/top-quizzes
router.get("/stats/top-quizzes", protectRoute, async (req, res) => {
  try {
    // Lấy top 5 quiz theo số lượt chơi
    const topQuizzes = await Play.aggregate([
      { $group: { _id: "$quizId", plays: { $sum: 1 } } },
      { $sort: { plays: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: "quizzes",
          localField: "_id",
          foreignField: "_id",
          as: "quiz",
        },
      },
      { $unwind: "$quiz" },
      { $project: { name: "$quiz.title", plays: 1 } },
    ]);

    // Lấy số quiz theo category
    const quizByCategory = await Quiz.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
    ]);

    res.json({ topQuizzes, quizByCategory });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi khi lấy dữ liệu chart" });
  }
});

export default router;
