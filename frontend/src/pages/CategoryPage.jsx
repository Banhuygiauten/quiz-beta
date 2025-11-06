import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { axiosInstance } from "../lib/axios";

export default function CategoryPage() {
  const { categoryName } = useParams();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await axiosInstance.get("/quizzes");
        const data = Array.isArray(res.data) ? res.data : [];
        setQuizzes(data.filter((q) => q.category === categoryName));
      } catch (err) {
        console.error("Lỗi khi fetch quizzes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuizzes();
  }, [categoryName]);

  if (loading) return <p className="p-4">Đang tải...</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">{categoryName}</h1>
      {quizzes.length === 0 ? (
        <p>Không có quiz nào trong chủ đề này.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <div
              key={quiz._id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold mb-2">{quiz.title}</h3>
                <p className="text-gray-600 mb-2">{quiz.description}</p>
              </div>
              <Link
                to={`/quiz/${quiz._id}`}
                className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded text-center"
              >
                Bắt đầu Quiz
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
