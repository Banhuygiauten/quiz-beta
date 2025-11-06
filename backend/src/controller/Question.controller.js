import Question from "../model/Question.model.js";
import Quiz from "../model/Quiz.model.js";

export const createQuestion = async (req, res) => {
  try {
    const { quizId, type, questionText, options, points } = req.body;

    if (!quizId || !type || !questionText) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ message: "Quiz does not exist" });
    if (type === "multiple_choice") {
      if (!options || !Array.isArray(options) || options.length === 0) {
        return res
          .status(400)
          .json({ message: "Multiple choice question must have options" });
      }

      for (let i = 0; i < options.length; i++) {
        if (!options[i].text) {
          return res
            .status(400)
            .json({ message: `Option ${i + 1} is missing text` });
        }
      }
    }

    const question = await Question.create({
      quizId,
      type,
      questionText,
      options,
      points,
    });

    // Thêm vào quiz
    quiz.questions.push(question._id);
    await quiz.save();

    res.status(201).json(question);
  } catch (error) {
    console.error("Error in createQuestion:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getQuestionsByQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;
    const questions = await Question.find({ quizId }).populate(
      "quizId",
      "title"
    );

    res.status(200).json(questions);
  } catch (error) {
    console.error("Error in getQuestionsByQuiz:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedQuestion = await Question.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedQuestion) {
      return res.status(404).json({ message: "Question không tồn tại" });
    }
    res.status(200).json(updatedQuestion);
  } catch (error) {
    console.error("Error in updateQuestion:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const question = await Question.findById(id);
    if (!question) {
      return res.status(404).json({ message: "Question không tồn tại" });
    }

    // Xóa khỏi Quiz
    await Quiz.findByIdAndUpdate(question.quizId, {
      $pull: { questions: question._id },
    });
    await Question.findByIdAndDelete(id);

    res.status(200).json({ message: "Xóa question thành công" });
  } catch (error) {
    console.error("Error in deleteQuestion:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
