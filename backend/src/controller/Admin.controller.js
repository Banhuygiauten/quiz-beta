import User from "../model/User.model.js";
import Quiz from "../model/Quiz.model.js";
import Play from "../model/Play.model.js";

export const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalQuizzes = await Quiz.countDocuments();
    const totalPlays = (await Play) ? await Play.countDocuments() : 0;

    res.status(200).json({
      totalUsers,
      totalQuizzes,
      totalPlays,
    });
  } catch (error) {
    console.error("Error getting stats:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
