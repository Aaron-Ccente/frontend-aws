import { createContext, useState } from "react";
import Auth from "../services/Auth";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const userData = localStorage.getItem("userData");
    return userData ? JSON.parse(userData) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("token");
  });

  const login = async (data) => {
    try {
      const response = await Auth.login(data);

      localStorage.setItem("userData", JSON.stringify(response.user));
      localStorage.setItem("token", response.token);

      setUser(response.user);
      setToken(response.token);

      return response;
    } catch (error) {
      console.error("Error en login", error);
      throw error;
    }
  };

  const logOut = () => {
    localStorage.removeItem("userData");
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
  };

  const values = {
    user,
    token,
    login,
    logOut,
    isAuthenticated: Boolean(user && token),
  };

  return (
    <AuthContext.Provider value={values}>
      {children}
    </AuthContext.Provider>
  );
};
