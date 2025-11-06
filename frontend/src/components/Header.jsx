import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.svg";
import classNames from "classnames/bind";
import styles from "../components/Header.module.scss";
import { FaSearch } from "react-icons/fa";
import { useAuthStore } from "../store/useAuthStore";
import { axiosInstance } from "../lib/axios";

const cx = classNames.bind(styles);

const Header = () => {
  const { authUser, logout } = useAuthStore();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Thêm ref để lưu timeoutId
  const typingTimeoutRef = useRef(null);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);

    // Nếu user tiếp tục gõ, hủy timeout cũ
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Tạo timeout mới (500ms sau khi dừng gõ mới gọi API)
    typingTimeoutRef.current = setTimeout(async () => {
      if (value.trim().length > 1) {
        try {
          const res = await axiosInstance.get(`/quizzes?search=${value}`);
          const quizzes = Array.isArray(res.data)
            ? res.data
            : res.data.quizzes || [];
          setResults(quizzes);
          console.log("API data:", res.data);
        } catch (err) {
          console.error("Search error:", err);
          setResults([]);
        }
      } else {
        setResults([]);
      }
    }, 500); // ⏱ delay 0.5s
  };

  return (
    <header className={cx("wrapper")}>
      <div className={cx("container")}>
        {/* Logo */}
        <div className={cx("logo")}>
          <Link to="/">
            <img src={logo} alt="Quizz Logo" />
          </Link>
        </div>

        {/* Search box */}
        {/* <div className={cx("search-box")}>
          <FaSearch />
          <input
            placeholder="Tìm kiếm quizz"
            value={query}
            onChange={handleSearch}
          />

          {results.length > 0 && (
            <ul className={cx("search-results")}>
              {results.map((quiz) => (
                <li key={quiz._id}>
                  <Link to={`/quiz/${quiz._id}`}>{quiz.title}</Link>
                </li>
              ))}
            </ul>
          )}
        </div> */}

        {/* Auth section */}
        <div className={cx("auth-section")}>
          {authUser ? (
            <>
              <p className="mb-2 text-gray-700">Hi, {authUser.userName}</p>
              <button onClick={handleLogout} className={cx("logout-btn")}>
                Đăng xuất
              </button>
            </>
          ) : (
            <Link to="/login">
              <button className={cx("login-btn")}>Đăng nhập</button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
