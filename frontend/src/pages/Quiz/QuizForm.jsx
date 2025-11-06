import React, { useState, useEffect } from "react";
import { axiosInstance } from "../../lib/axios.js";
import toast from "react-hot-toast";
import { createQuestionFrontend } from "../../lib/questionHelper.js";

const QuizForm = ({ quiz, onClose, onSaved }) => {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    timeLimit: 0,
  });
  const [savedQuizId, setSavedQuizId] = useState(null);

  const [questions, setQuestions] = useState([]);
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [questionData, setQuestionData] = useState({
    type: "multiple_choice",
    questionText: "",
    options: [{ text: "", isCorrect: false }],
    points: 1,
    answer: "",
  });

  // Khi quiz thay đổi
  useEffect(() => {
    if (quiz) {
      setFormData(quiz);
      setSavedQuizId(quiz._id);
      setQuestions([]); // reset danh sách câu hỏi
      setShowQuestionForm(false);
      setEditingQuestion(null);
      setQuestionData({
        type: "multiple_choice",
        questionText: "",
        options: [{ text: "", isCorrect: false }],
        points: 1,
        answer: "",
      });
    }
  }, [quiz]);

  // Fetch question khi savedQuizId thay đổi
  useEffect(() => {
    if (!savedQuizId) return;
    fetchQuestions();
  }, [savedQuizId]);

  const fetchQuestions = async () => {
    try {
      const res = await axiosInstance.get(`/questions/quiz/${savedQuizId}`);
      setQuestions(res.data);
    } catch (err) {
      toast.error("Lỗi khi tải câu hỏi");
    }
  };

  // Quiz submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let res;
      if (quiz) {
        res = await axiosInstance.put(`/quizzes/${quiz._id}`, formData);
      } else {
        res = await axiosInstance.post("/quizzes", formData);
      }
      setSavedQuizId(res.data._id);
      onSaved(res.data);
      toast.success("Lưu quiz thành công");
    } catch (err) {
      toast.error(err.response?.data?.message || "Lỗi khi lưu quiz");
    }
  };

  // Question CRUD
  const handleQuestionSave = async (e) => {
    e.preventDefault();

    if (!savedQuizId) {
      toast.error("Vui lòng lưu Quiz trước khi thêm câu hỏi");
      return;
    }

    try {
      let savedQuestion;
      if (editingQuestion) {
        // Cập nhật question
        const res = await axiosInstance.put(
          `/questions/${editingQuestion._id}`,
          questionData
        );
        savedQuestion = res.data;
        setQuestions((prev) =>
          prev.map((q) => (q._id === savedQuestion._id ? savedQuestion : q))
        );
        toast.success("Cập nhật câu hỏi thành công");
      } else {
        // Tạo question mới qua helper để tự validate options
        savedQuestion = await createQuestionFrontend(savedQuizId, questionData);
        if (savedQuestion) {
          setQuestions((prev) => [...prev, savedQuestion]);
        } else return; // nếu tạo thất bại thì không reset form
      }

      // Reset form question
      setShowQuestionForm(false);
      setEditingQuestion(null);
      setQuestionData({
        type: "multiple_choice",
        questionText: "",
        options: [{ text: "", isCorrect: false }],
        points: 1,
        answer: "",
      });
    } catch (err) {
      console.error(err);
      toast.error("Lỗi khi lưu câu hỏi");
    }
  };
  const handleQuestionEdit = (q) => {
    setEditingQuestion(q);
    // Deep copy options để không chỉnh trực tiếp vào state questions
    setQuestionData({
      ...q,
      options: q.options ? [...q.options] : [{ text: "", isCorrect: false }],
    });
    setShowQuestionForm(true);
  };

  const handleQuestionDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa câu hỏi này?")) return;
    try {
      await axiosInstance.delete(`/questions/${id}`);
      setQuestions((prev) => prev.filter((q) => q._id !== id));
      toast.success("Xóa câu hỏi thành công");
    } catch (err) {
      toast.error("Lỗi khi xóa câu hỏi");
    }
  };

  return (
    <div className="bg-white shadow p-4 rounded mb-4">
      {/* Quiz Form */}
      <h2 className="text-xl font-bold mb-3">
        {quiz ? "Sửa Quiz" : "Thêm Quiz Mới"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-3 mb-4">
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Tiêu đề"
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={(e) =>
            setFormData({ ...formData, category: e.target.value })
          }
          placeholder="Danh mục"
          className="w-full border p-2 rounded"
          required
        />
        <textarea
          name="description"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          placeholder="Mô tả"
          className="w-full border p-2 rounded"
        />
        <input
          type="number"
          name="timeLimit"
          value={formData.timeLimit}
          onChange={(e) =>
            setFormData({ ...formData, timeLimit: Number(e.target.value) })
          }
          placeholder="Thời gian (phút)"
          className="w-full border p-2 rounded"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Lưu Quiz
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Hủy
          </button>
        </div>
      </form>

      {/* Question Section */}
      {savedQuizId && (
        <div className="border-t pt-4">
          <h3 className="text-lg font-bold mb-2">Quản lý Câu hỏi</h3>
          <button
            onClick={() => setShowQuestionForm(true)}
            className="bg-green-600 text-white px-3 py-1 rounded mb-2"
          >
            + Thêm câu hỏi
          </button>

          {/* Question Form */}
          {showQuestionForm && (
            <form onSubmit={handleQuestionSave} className="border p-2 mb-2">
              <input
                type="text"
                placeholder="Câu hỏi"
                value={questionData.questionText}
                onChange={(e) =>
                  setQuestionData({
                    ...questionData,
                    questionText: e.target.value,
                  })
                }
                className="border p-1 w-full mb-1"
                required
              />

              {/* Dynamic Inputs based on type */}
              {questionData.type === "multiple_choice" && (
                <div>
                  {questionData.options.map((opt, i) => (
                    <div key={i} className="flex gap-2 mb-1 items-center">
                      <input
                        type="text"
                        placeholder={`Option ${i + 1}`}
                        value={opt.text}
                        onChange={(e) => {
                          const newOptions = [...questionData.options];
                          newOptions[i].text = e.target.value;
                          setQuestionData({
                            ...questionData,
                            options: newOptions,
                          });
                        }}
                        className="border p-1 flex-1"
                        required
                      />
                      <label>
                        <input
                          type="checkbox"
                          checked={opt.isCorrect}
                          onChange={(e) => {
                            const newOptions = [...questionData.options];
                            newOptions[i].isCorrect = e.target.checked;
                            setQuestionData({
                              ...questionData,
                              options: newOptions,
                            });
                          }}
                        />{" "}
                        Đúng
                      </label>
                      {questionData.options.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const newOptions = questionData.options.filter(
                              (_, index) => index !== i
                            );
                            setQuestionData({
                              ...questionData,
                              options: newOptions,
                            });
                          }}
                          className="bg-red-500 text-white px-2 py-1 rounded"
                        >
                          Xóa
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setQuestionData({
                        ...questionData,
                        options: [
                          ...questionData.options,
                          { text: "", isCorrect: false },
                        ],
                      })
                    }
                    className="bg-gray-200 px-2 py-1 rounded"
                  >
                    + Thêm Option
                  </button>
                </div>
              )}

              <input
                type="number"
                value={questionData.points}
                onChange={(e) =>
                  setQuestionData({
                    ...questionData,
                    points: Number(e.target.value),
                  })
                }
                className="border p-1 w-full mb-1"
                min={1}
              />

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-3 py-1 rounded"
                >
                  Lưu
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowQuestionForm(false);
                    setEditingQuestion(null);
                    setQuestionData({
                      type: "multiple_choice",
                      questionText: "",
                      options: [{ text: "", isCorrect: false }],
                      points: 1,
                      answer: "",
                    });
                  }}
                  className="bg-gray-500 text-white px-3 py-1 rounded"
                >
                  Hủy
                </button>
              </div>
            </form>
          )}

          {/* Question List */}
          <ul>
            {questions.map((q) => (
              <li key={q._id} className="border-b py-1 flex justify-between">
                <span>
                  {q.questionText} ({q.type})
                </span>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleQuestionEdit(q)}
                    className="bg-blue-500 text-white px-2 rounded"
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => handleQuestionDelete(q._id)}
                    className="bg-red-500 text-white px-2 rounded"
                  >
                    Xóa
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default QuizForm;
