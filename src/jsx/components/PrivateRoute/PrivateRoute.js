// src/components/PrivateRoute.js
import React from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("access_token_admin");
  const currentPath = window.location.pathname;

  const ukWebsiteUrl = process.env.REACT_APP_UK_WEBSITE_URL;
  const userLoginUrl = `${ukWebsiteUrl}/login_email`;

  // check if route contains "user"
  const isUserRoute = currentPath.includes("/user");

  const redirectToLogin = () => {
    window.location.href = userLoginUrl;
    return null;
  };

  if (!token) {
    return isUserRoute ? redirectToLogin() : <Navigate to="/admin-login" replace />;
  }

  try {
    const decoded = jwtDecode(token);
    const isExpired = decoded.exp < Date.now() / 1000;

    if (isExpired) {
      localStorage.clear();
      return isUserRoute ? redirectToLogin() : <Navigate to="/admin-login" replace />;
    }
  } catch (error) {
    console.error("Invalid token");
    localStorage.clear();
    return isUserRoute ? redirectToLogin() : <Navigate to="/admin-login" replace />;
  }

  return children;
};

export default PrivateRoute;







