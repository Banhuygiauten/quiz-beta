import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { axiosInstance } from "../lib/axios";

export default function Home() {
  const [quizzes, setQuizzes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await axiosInstance.get("/quizzes");
        const data = Array.isArray(res.data) ? res.data : [];
        setQuizzes(data);

        // Lấy danh sách chủ đề (category)
        const uniqueCategories = [...new Set(data.map((q) => q.category))];
        setCategories(uniqueCategories);
      } catch (err) {
        console.error("Lỗi khi fetch quizzes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuizzes();
  }, []);

  if (loading) return <p className="p-4">Đang tải quizzes...</p>;
  if (quizzes.length === 0) return <p className="p-4">Chưa có quiz nào.</p>;

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="fixed top-30 left-0 h-500px w-64 bg-white border-r shadow flex flex-col z-40">
        <div>
          <h2 className="text-xl font-bold p-4 border-b">Quiz Topics</h2>
          <ul className="p-4 space-y-3 overflow-y-auto">
            {categories.map((cat) => (
              <li key={cat}>
                <a
                  href={`#${cat}`}
                  className="block text-gray-700 hover:text-blue-600 transition"
                >
                  {cat}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8 bg-gray-50 ml-64">
        <h1 className="text-3xl font-bold mb-6">Tất cả Quiz</h1>
        {categories.map((cat) => (
          <section key={cat} id={cat} className="mb-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold">{cat}</h2>
              <Link
                to={`/category/${cat}`}
                className="text-blue-500 hover:underline"
              >
                Xem tất cả →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {quizzes
                .filter((q) => q.category === cat)
                .slice(0, 3) // chỉ lấy 3 quiz mới nhất
                .map((quiz) => (
                  <div
                    key={quiz._id}
                    className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-lg font-bold mb-2">{quiz.title}</h3>
                      <p className="text-gray-600 mb-2">{quiz.description}</p>
                      <p className="text-sm text-gray-400">
                        Category: {quiz.category}
                      </p>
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
          </section>
        ))}
      </main>
    </div>
  );
}
