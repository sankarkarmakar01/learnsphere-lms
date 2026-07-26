import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  //^ Check for token on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        //* Decode token to get role (for simplicity, assuming client-side decoding is safe for display purposes)
        const payload = JSON.parse(atob(token.split(".")[1]));
        setUser({ token, role: payload.role });
        localStorage.setItem("userId", payload.userId);
      } catch (error) {
        console.error("Error decoding token:", error);
      }
    }
    setLoading(false);
  }, []);

  //* Signup
  const signup = async (username, email, password, role) => {
    try {
      const response = await axios.post(
        window.BACKEND_URL + "/api/auth/signup",
        { username, email, password, role }
      );
      localStorage.setItem("token", response.data.token);
      const payload = JSON.parse(atob(response.data.token.split(".")[1]));
      localStorage.setItem("userId", payload.userId);
      setUser({ token: response.data.token, role: payload.role });
    } catch (error) {
      throw error.response?.data?.message || error.message || "Signup failed";
    }
  };

  //* Login
  const login = async (email, password) => {
    try {
      const response = await axios.post(
        window.BACKEND_URL + "/api/auth/login",
        { email, password }
      );
      localStorage.setItem("token", response.data.token);
      const payload = JSON.parse(atob(response.data.token.split(".")[1]));
      localStorage.setItem("userId", payload.userId);
      setUser({ token: response.data.token, role: payload.role });
    } catch (error) {
      throw error.response?.data?.message || error.message || "Login failed";
    }
  };

  //* Logout
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("avatar");
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
