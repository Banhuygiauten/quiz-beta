import React from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthstore";

export default function ProtectedRoute({ children, role }) {
  const { authUser } = useAuthStore();

  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  if (role && authUser.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}
