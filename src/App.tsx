import React from "react";
import { Routes, Route, Navigate } from "react-router";

import {
  Home,
  Login,
  Signup,
  AllTodo,
  Todo,
  Profile,
  RecoverPage,
  VerifyComponent,
  ResetPasswordComponent,
} from "./pages";
import Dashboard from "./components/layout/Dashboard";
import ProtectedRoute from "./router/ProtectedRoute";
import useTokenRefresh from "./hooks/useTokenRefresh";

const App: React.FC = () => {
  const loading = useTokenRefresh();

  // Wait for the token refresh check to finish before rendering any routes
  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <nav className="h-16 bg-gray-100 animate-pulse border-b border-gray-200" />
        <main className="max-w-xl mx-auto px-4 py-12 space-y-8">
          <div className="h-64 bg-gray-50 rounded-2xl animate-pulse" />
          <div className="h-96 bg-gray-50 rounded-2xl animate-pulse" />
        </main>
      </div>
    );
  }
  return (
    <Routes>
      {/* Public — redirect authenticated users to dashboard */}
      <Route
        path="/"
        element={
          <ProtectedRoute needAuth={false} redirectTo="/dashboard">
            <Home />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="signup" replace />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
      </Route>

      {/* Password recovery — open to everyone */}
      <Route path="/recover" element={<RecoverPage />}>
        <Route index element={<Navigate to="verify" replace />} />
        <Route path="verify" element={<VerifyComponent />} />
        <Route path="resetPassword" element={<ResetPasswordComponent />} />
      </Route>

      {/* Protected dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute redirectTo="/">
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route path="allTodo" element={<AllTodo />} />
        <Route path="todo" element={<Todo />} />
        <Route path="profile" element={<Profile />} />
        <Route index element={<Navigate to="allTodo" />} />
      </Route>
    </Routes>
  );
};

export default App;
