import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminRoute({ children }) {
  const { user } = useAuth();

  // If no user, redirect to login
  if (!user) {
    return <Navigate to="/login" />;
  }

  // If not admin, redirect to home or user dashboard
  if (user.role !== "admin") {
    return <Navigate to="/" />;
  }

  // If admin, allow access
  return children;
}
