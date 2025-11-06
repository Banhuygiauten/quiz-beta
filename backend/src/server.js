import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import axios from "axios";
import { app, server } from "./lib/socket.js";

import { connectDB } from "./lib/db.js";

// Import routes
import authRoutes from "./routes/auth.route.js";
import attemptRoutes from "./routes/attempt.route.js";
import leaderboardRoutes from "./routes/leaderBoard.route.js";
import questionRoutes from "./routes/question.route.js";
import quizRoutes from "./routes/quiz.route.js";
import userRoutes from "./routes/user.route.js";
import playRoutes from "./routes/play.route.js";

dotenv.config();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/attempts", attemptRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/users", userRoutes);
app.use("/api/plays", playRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

export const axiosInstance = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});
connectDB()
  .then(() => {
    server.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
  });
