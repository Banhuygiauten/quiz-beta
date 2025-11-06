import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export default function QuizPage() {
  const { quizId } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const { data } = await axiosInstance.get(`/quizzes/${quizId}`);
        setQuiz(data);
      } catch {
        toast.error("Không thể tải quiz");
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [quizId]);

  if (loading) return <p className="text-center mt-10">Đang tải quiz...</p>;
  if (!quiz) return <p className="text-center mt-10">Quiz không tồn tại</p>;

  const handleChange = (questionId, value) =>
    setAnswers((prev) => ({ ...prev, [questionId]: value }));

  const handleSubmit = async () => {
    let score = 0;

    quiz.questions.forEach((q) => {
      const userAns = answers[q._id];
      if (q.type === "multiple_choice") {
        const correct = q.options
          .filter((o) => o.isCorrect)
          .map((o) => o.text)
          .sort()
          .join(",");
        const selected = (userAns || []).sort().join(",");
        if (selected === correct) score += q.points;
      } else if (q.type === "true_false") {
        if (userAns === q.answer) score += q.points;
      } else if (q.type === "fill_blank") {
        if (
          (userAns || "").trim().toLowerCase() ===
          (q.answer || "").trim().toLowerCase()
        ) {
          score += q.points;
        }
      }
    });

    try {
      await axiosInstance.post("/plays", { quizId: quiz._id, score });
      toast.success(`Bạn được ${score} điểm!`);
      navigate("/");
    } catch {
      toast.error("Không thể lưu kết quả");
    }
  };

  const renderQuestion = (q, idx) => (
    <div
      key={q._id}
      className="mb-8 p-6 border border-gray-300 rounded-xl shadow-md bg-white"
    >
      <p className="font-semibold text-lg mb-4">
        {idx + 1}. {q.questionText}
      </p>

      {q.type === "multiple_choice" &&
        q.options.map((opt, i) => (
          <label
            key={i}
            className="flex items-center gap-2 mb-2 cursor-pointer hover:bg-gray-100 p-2 rounded"
          >
            <input
              type="checkbox"
              value={opt.text}
              checked={(answers[q._id] || []).includes(opt.text)}
              onChange={(e) => {
                const selected = answers[q._id] || [];
                handleChange(
                  q._id,
                  e.target.checked
                    ? [...selected, opt.text]
                    : selected.filter((s) => s !== opt.text)
                );
              }}
              className="cursor-pointer"
            />
            {opt.text}
          </label>
        ))}

      {q.type === "true_false" && (
        <select
          value={answers[q._id] || ""}
          onChange={(e) => handleChange(q._id, e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option value="">-- Chọn --</option>
          <option value="true">True</option>
          <option value="false">False</option>
        </select>
      )}

      {q.type === "fill_blank" && (
        <input
          type="text"
          value={answers[q._id] || ""}
          onChange={(e) => handleChange(q._id, e.target.value)}
          className="border p-2 rounded w-full"
          placeholder="Điền câu trả lời..."
        />
      )}
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8 text-center">{quiz.title}</h1>

      {quiz.questions.map(renderQuestion)}

      <div className="text-center mt-8">
        <button
          onClick={handleSubmit}
          className="bg-gradient-to-r from-orange-400 to-yellow-500 hover:from-orange-500 hover:to-yellow-600 text-white font-semibold px-8 py-3 rounded-lg shadow-lg"
        >
          Nộp bài
        </button>
      </div>
    </div>
  );
}
