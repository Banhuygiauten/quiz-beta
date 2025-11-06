import Leaderboard from "../model/Leaderboard.model.js";

export const getLeaderboard = async (req, res) => {
  try {
    const { quizId } = req.params;
    const leaderboard = await Leaderboard.find({ quizId })
      .populate("userId", "userName email")
      .sort({ highestScore: -1, attempts: 1 });

    res.status(200).json(leaderboard);
  } catch (error) {
    console.error("Error in getLeaderboard:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
