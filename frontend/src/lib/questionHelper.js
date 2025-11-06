import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const createQuestionFrontend = async (quizId, questionData) => {
  try {
    if (!quizId) throw new Error("quizId không được để trống");
    if (!questionData.type || !questionData.questionText)
      throw new Error("Type và questionText là bắt buộc");

    switch (questionData.type) {
      case "multiple_choice":
        if (
          !Array.isArray(questionData.options) ||
          questionData.options.length === 0
        ) {
          throw new Error("Multiple choice phải có ít nhất 1 option");
        }
        // Loại bỏ option trống
        questionData.options = questionData.options.filter(
          (opt) => opt.text && opt.text.trim() !== ""
        );
        if (questionData.options.length === 0)
          throw new Error("Options không được để trống");
        break;

      case "true_false":
        if (questionData.answer !== true && questionData.answer !== false) {
          throw new Error("True/False phải có câu trả lời là true hoặc false");
        }
        break;

      case "fill_blank":
        if (!questionData.answer || questionData.answer.trim() === "") {
          throw new Error("Fill in the blank phải có đáp án");
        }
        break;

      default:
        throw new Error(`Loại câu hỏi không hợp lệ: ${questionData.type}`);
    }

    const res = await axiosInstance.post("/questions", {
      ...questionData,
      quizId,
    });

    toast.success("Tạo question thành công!");
    return res.data;
  } catch (err) {
    console.error("createQuestionFrontend error:", err.message);
    toast.error(err.message || "Không thể tạo question");
    return null;
  }
};
