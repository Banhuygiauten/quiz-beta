import React from "react";
import { Link, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/useAuthstore";

export default function AdminLayout() {
  const { authUser, logout } = useAuthStore();

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-gray-200">
          Admin Panel
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link
            to="/admin/admindashboard"
            className="block px-4 py-2 rounded hover:bg-purple-600 hover:text-white"
          >
            Dashboard
          </Link>
          <Link
            to="/admin/quizzes"
            className="block px-4 py-2 rounded hover:bg-purple-600 hover:text-white"
          >
            Quizzes
          </Link>
          <Link
            to="/admin/users"
            className="block px-4 py-2 rounded hover:bg-purple-600 hover:text-white"
          >
            Users
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-200">
          {authUser && (
            <>
              <p className="mb-2 text-gray-700">Hi, {authUser.userName}</p>
              <button
                onClick={logout}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded"
              >
                Đăng xuất
              </button>
            </>
          )}
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 overflow-auto">
        <Outlet /> {/* React Router Outlet để hiển thị page con */}
      </main>
    </div>
  );
}
