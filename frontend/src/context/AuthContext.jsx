import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/client";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("ef_user") || "null"));
  const [orders, setOrders] = useState([]);

  const login = (payload) => {
    localStorage.setItem("ef_token", payload.token);
    localStorage.setItem("ef_user", JSON.stringify(payload.user));
    setUser(payload.user);
  };
  const logout = () => {
    localStorage.removeItem("ef_token");
    localStorage.removeItem("ef_user");
    setUser(null);
    setOrders([]);
  };
  const fetchProfile = async () => {
    if (!localStorage.getItem("ef_token")) return;
    const { data } = await api.get("/auth/profile");
    setOrders(data.orders);
    setUser(data.user);
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return <AuthContext.Provider value={{ user, orders, login, logout, fetchProfile }}>{children}</AuthContext.Provider>;
}
