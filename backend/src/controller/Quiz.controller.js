import Quiz from "../model/Quiz.model.js";

export const createQuiz = async (req, res) => {
  try {
    const { title, description, category, timeLimit, questions } = req.body;

    if (!title || !category) {
      return res.status(400).json({ message: "Title và Category là bắt buộc" });
    }

    const quiz = await Quiz.create({
      title,
      description,
      category,
      authorId: req.user._id,
      timeLimit,
      questions,
    });

    res.status(201).json(quiz);
  } catch (error) {
    console.error("Error in createQuiz:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find()
      .populate("authorId", "userName email")
      .populate("questions");

    res.status(200).json(quizzes);
  } catch (error) {
    console.error("Error in getQuizzes:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)
      .populate("authorId", "userName email")
      .populate("questions");

    if (!quiz) {
      return res.status(404).json({ message: "Quiz không tồn tại" });
    }

    res.status(200).json(quiz);
  } catch (error) {
    console.error("Error in getQuizById:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz không tồn tại" });
    }

    // Kiểm tra quyền: tác giả hoặc admin
    if (
      quiz.authorId.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res
        .status(403)
        .json({ message: "Bạn không có quyền sửa quiz này" });
    }

    const updatedQuiz = await Quiz.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.status(200).json(updatedQuiz);
  } catch (error) {
    console.error("Error in updateQuiz:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * @desc    Xóa quiz
 * @route   DELETE /api/quizzes/:id
 */
export const deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz không tồn tại" });
    }

    // Kiểm tra quyền tác giả
    if (quiz.authorId.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Bạn không có quyền xóa quiz này" });
    }

    await quiz.deleteOne();

    res.status(200).json({ message: "Xóa quiz thành công" });
  } catch (error) {
    console.error("Error in deleteQuiz:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
