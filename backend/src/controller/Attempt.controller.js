import Attempt from "../model/Attempt.model.js";
import Quiz from "../model/Quiz.model.js";
import Leaderboard from "../model/Leaderboard.model.js";

export const submitAttempt = async (req, res) => {
  try {
    const { quizId, answers } = req.body;
    const userId = req.user._id;

    const quiz = await Quiz.findById(quizId).populate("questions");
    if (!quiz) return res.status(404).json({ message: "Quiz không tồn tại" });

    let score = 0;
    let totalPoints = 0;
    const detailedAnswers = [];

    for (const question of quiz.questions) {
      totalPoints += question.points;

      const userAnswer = answers.find(
        (a) => String(a.questionId) === String(question._id)
      );
      if (!userAnswer) continue;

      const correctOption = question.options.find((o) => o.isCorrect);
      const isCorrect =
        correctOption && userAnswer.selectedOption === correctOption.text;

      if (isCorrect) score += question.points;

      detailedAnswers.push({
        questionId: question._id,
        selectedOption: userAnswer.selectedOption,
        isCorrect,
      });
    }

    const attempt = await Attempt.create({
      userId,
      quizId,
      score,
      totalPoints,
      answers: detailedAnswers,
      startedAt: new Date(),
      finishedAt: new Date(),
    });

    // Update leaderboard
    const leaderboard = await Leaderboard.findOne({ quizId, userId });
    if (leaderboard) {
      leaderboard.highestScore = Math.max(leaderboard.highestScore, score);
      leaderboard.attempts += 1;
      leaderboard.lastAttemptAt = new Date();
      await leaderboard.save();
    } else {
      await Leaderboard.create({
        quizId,
        userId,
        highestScore: score,
        attempts: 1,
        lastAttemptAt: new Date(),
      });
    }

    res.status(201).json({ attempt, score, totalPoints });
  } catch (error) {
    console.error("Error in submitAttempt:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Lấy danh sách attempt của user
export const getUserAttempts = async (req, res) => {
  try {
    const attempts = await Attempt.find({ userId: req.user._id }).populate(
      "quizId"
    );
    res.json(attempts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Lấy chi tiết attempt theo ID
export const getAttemptById = async (req, res) => {
  try {
    const attempt = await Attempt.findById(req.params.attemptId).populate(
      "quizId"
    );
    if (!attempt)
      return res.status(404).json({ message: "Attempt không tồn tại" });
    res.json(attempt);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Xoá attempt
export const deleteAttempt = async (req, res) => {
  try {
    const attempt = await Attempt.findByIdAndDelete(req.params.attemptId);
    if (!attempt)
      return res.status(404).json({ message: "Attempt không tồn tại" });
    res.json({ message: "Xoá attempt thành công" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
