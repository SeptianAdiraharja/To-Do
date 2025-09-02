import { createContext, useState, useContext } from "react";
import API from "../services/api";

// Membuat context Auth agar bisa dipakai di semua komponen
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // State global untuk token & user login
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  // Login user
  const login = async (email, password) => {
    const res = await API.post("/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    setToken(res.data.token);
  };

  // Register user
  const register = async (email, password) => {
    const res = await API.post("/auth/register", { email, password });
    localStorage.setItem("token", res.data.token);
    setToken(res.data.token);
  };

  // Logout user
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook untuk gunakan AuthContext
export const useAuth = () => useContext(AuthContext);
