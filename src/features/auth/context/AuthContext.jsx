import { createContext, useContext, useState } from "react";
import authService from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("fsd_exam_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = async (credentials) => {
    const data = await authService.login(credentials);

    localStorage.setItem("fsd_exam_token", data.token);
    localStorage.setItem("fsd_exam_user", JSON.stringify(data.user));

    setUser(data.user);
    return data.user;
  };

  const register = async (userData) => {
    return authService.register(userData);
  };

  const logout = () => {
    localStorage.removeItem("fsd_exam_token");
    localStorage.removeItem("fsd_exam_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};