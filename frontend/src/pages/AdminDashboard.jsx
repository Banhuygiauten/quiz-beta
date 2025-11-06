import React, { useEffect, useState } from "react";
import { axiosInstance } from "../lib/axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalQuizzes: 0,
    totalPlays: 0,
  });
  const [chartData, setChartData] = useState({
    topQuizzes: [],
    quizByCategory: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#8dd1e1"];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resStats, resChart] = await Promise.all([
          axiosInstance.get("/plays/stats", { withCredentials: true }),
          axiosInstance.get("/plays/stats/top-quizzes", {
            withCredentials: true,
          }),
        ]);

        setStats({
          totalUsers: resStats.data.totalUsers || 0,
          totalQuizzes: resStats.data.totalQuizzes || 0,
          totalPlays: resStats.data.totalPlays || 0,
        });

        setChartData({
          topQuizzes: resChart.data.topQuizzes || [],
          quizByCategory: resChart.data.quizByCategory || [],
        });
      } catch (err) {
        setError("Không thể tải dữ liệu thống kê");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard Admin</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Tổng người dùng" value={stats.totalUsers} />
        <StatCard title="Tổng bài Quiz" value={stats.totalQuizzes} />
        <StatCard title="Tổng lượt chơi" value={stats.totalPlays} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white shadow-md rounded-lg p-4">
          <h2 className="text-xl font-bold mb-4">
            Top 5 Quiz được chơi nhiều nhất
          </h2>
          <BarChart width={500} height={300} data={chartData.topQuizzes || []}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="plays" fill="#8884d8" />
          </BarChart>
        </div>

        <div className="bg-white shadow-md rounded-lg p-4">
          <h2 className="text-xl font-bold mb-4">Số Quiz theo Category</h2>
          <PieChart width={400} height={300}>
            <Pie
              data={chartData.quizByCategory || []}
              dataKey="count"
              nameKey="_id"
              cx="50%"
              cy="50%"
              outerRadius={80}
              fill="#82ca9d"
              label
            >
              {(chartData.quizByCategory || []).map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 text-center">
      <h2 className="text-lg font-semibold mb-2">{title}</h2>
      <p className="text-4xl font-bold text-purple-600">{value}</p>
    </div>
  );
}
