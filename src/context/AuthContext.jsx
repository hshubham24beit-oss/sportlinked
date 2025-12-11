import { createContext, useContext, useEffect, useMemo, useState } from "react";
import * as api from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("sportslinked_auth");
    if (saved) {
      const parsed = JSON.parse(saved);
      setUser(parsed.user);
      setToken(parsed.token);
    }
    setLoading(false);
  }, []);

  const persist = (nextUser, nextToken) => {
    setUser(nextUser);
    setToken(nextToken);
    localStorage.setItem(
      "sportslinked_auth",
      JSON.stringify({ user: nextUser, token: nextToken })
    );
  };

  const login = async (email, password) => {
    const res = await api.login({ email, password });
    persist(res.user, res.token);
    return res.user;
  };

  const signup = async (payload) => {
    const res = await api.signup(payload);
    persist(res.user, res.token);
    return res.user;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("sportslinked_auth");
  };

  const value = useMemo(() => ({
    user,
    token,
    loading,
    login,
    signup,
    logout,
    setUser,
    refreshProfile: async () => {
      if (!token) return null;
      const profile = await api.me();
      setUser(profile);
      persist(profile, token);
      return profile;
    }
  }), [user, token, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

