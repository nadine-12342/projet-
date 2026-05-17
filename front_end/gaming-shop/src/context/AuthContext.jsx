import { createContext, useContext, useEffect, useState } from "react";
import * as authService from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = window.localStorage.getItem("authUser");
    const storedToken = window.localStorage.getItem("authToken");

    if (storedToken && storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Failed to parse stored user:", error);
      }
    }

    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await authService.login(email, password);

    if (!response?.token || !response?.user) {
      throw new Error('Authentication failed.');
    }

    window.localStorage.setItem("authToken", response.token);
    window.localStorage.setItem("authUser", JSON.stringify(response.user));
    setUser(response.user);

    return response.user;
  };

  const register = async (name, email, password) => {
    return authService.register({ name, email, password });
  };

  const logout = () => {
    authService.clearAuthStorage();
    setUser(null);
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, currentUser: user, isAuthenticated, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);