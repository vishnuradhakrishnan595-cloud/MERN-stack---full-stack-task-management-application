import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

const initialUser = {
  id: "demo-user",
  name: "Vishnu Kumar",
  email: "vishnu@devtask.app",
  role: "Product Developer",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    if (!email || !password) throw new Error("Email and password are required.");
    if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error("Enter a valid email address.");
    if (password.length < 6) throw new Error("Password must be at least 6 characters.");

    await new Promise((resolve) => setTimeout(resolve, 450));
    setUser({ ...initialUser, email: email.trim() });
    return true;
  };

  const register = async ({ name, email, password }) => {
    if (!name?.trim() || !email || !password) {
      throw new Error("Name, email and password are required.");
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error("Enter a valid email address.");
    if (password.length < 6) throw new Error("Password must be at least 6 characters.");

    await new Promise((resolve) => setTimeout(resolve, 450));
    setUser({ ...initialUser, name: name.trim(), email: email.trim() });
    return true;
  };

  const logout = () => setUser(null);

  const updateProfile = (updates) => {
    setUser((current) => ({ ...current, ...updates }));
  };

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, register, logout, updateProfile }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
