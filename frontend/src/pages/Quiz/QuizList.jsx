import React, { useState, useEffect } from "react";
import { axiosInstance } from "../../lib/axios.js";
import toast from "react-hot-toast";
import QuizForm from "./QuizForm.jsx";

const QuizList = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingQuiz, setEditingQuiz] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Lấy danh sách quiz khi load trang
  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      const res = await axiosInstance.get("/quizzes");
      setQuizzes(res.data);
    } catch (err) {
      toast.error("Lỗi khi tải danh sách quiz");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa quiz này?")) return;
    try {
      await axiosInstance.delete(`/quizzes/${id}`);
      setQuizzes((prev) => prev.filter((quiz) => quiz._id !== id));
      toast.success("Xóa quiz thành công");
    } catch (err) {
      toast.error("Lỗi khi xóa quiz");
    }
  };

  const handleEdit = (quiz) => {
    setEditingQuiz(quiz);
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditingQuiz(null);
    setShowForm(true);
  };

  const handleSaved = (savedQuiz) => {
    if (editingQuiz) {
      // Cập nhật quiz đã sửa
      setQuizzes((prev) =>
        prev.map((q) => (q._id === savedQuiz._id ? savedQuiz : q))
      );
    } else {
      // Thêm quiz mới
      setQuizzes((prev) => [...prev, savedQuiz]);
    }
    setShowForm(false);
    setEditingQuiz(null);
  };

  if (loading) return <p>Đang tải...</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Quản lý Quiz</h1>
      <button
        onClick={handleAdd}
        className="bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        + Thêm Quiz
      </button>

      {showForm && (
        <QuizForm
          quiz={editingQuiz}
          onClose={() => setShowForm(false)}
          onSaved={handleSaved}
        />
      )}

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Tiêu đề</th>
            <th className="border p-2">Danh mục</th>
            <th className="border p-2">Thời gian</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {quizzes.map((quiz) => (
            <tr key={quiz._id}>
              <td className="border p-2">{quiz.title}</td>
              <td className="border p-2">{quiz.category}</td>
              <td className="border p-2">{quiz.timeLimit} phút</td>
              <td className="border p-2 flex gap-2">
                <button
                  onClick={() => handleEdit(quiz)}
                  className="bg-blue-500 text-white px-2 py-1 rounded"
                >
                  Sửa
                </button>
                <button
                  onClick={() => handleDelete(quiz._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default QuizList;
