import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export const ProtectedRoute = ({ children }) => {
  // 1. Redux-dan istifadəçinin daxil olub-olmadığını öyrənirik
  const { isAuthenticated } = useSelector((state) => state.user);

  // 2. Hal-hazırda hansı səhifəyə girmək istədiyini yadda saxlayırıq
  const location = useLocation();

  console.log(location);

  // 3. Əgər daxil olmayıbsa (isAuthenticated: false)
  if (!isAuthenticated) {
    // Onu login səhifəsinə göndər
    // "state={{ from: location }}" sayəsində login olandan sonra
    // geri - daxil olmaq istədiyi səhifəyə qaytara biləcəyik.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 4. Əgər daxil olubsa, "children" (yəni daxili səhifələr) ekranda görünsün
  return children;
};
