/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import { loginAdmin } from "../services/userApi";

const UserContext = createContext(null);

const readSession = () => {
  try {
    const saved = localStorage.getItem("breeze_user");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const displayNameFromEmail = (email) => {
  const name = String(email || "").split("@")[0];
  return name ? name.charAt(0).toUpperCase() + name.slice(1) : "Admin";
};

const pickUserId = (response) =>
  response.userId ??
  response.id ??
  response.adminId ??
  response.data?.userId ??
  response.data?.id ??
  response.data?.adminId ??
  response.user?.userId ??
  response.user?.id;

export function UserProvider({ children }) {
  const [user, setUser] = useState(readSession);

  useEffect(() => {
    if (user) {
      localStorage.setItem("breeze_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("breeze_user");
    }
  }, [user]);

  const login = async ({ email, password }) => {
    const normalizedEmail = email.trim();
    const res = await loginAdmin({ email: normalizedEmail, password });
    const response = res.data || {};
    const userId = pickUserId(response);

    if (userId == null || Number.isNaN(Number(userId))) {
      throw new Error(
        "Login succeeded, but backend response did not include numeric userId.",
      );
    }

    const nextUser = {
      id: Number(userId),
      name:
        response.name ??
        response.adminName ??
        response.username ??
        displayNameFromEmail(normalizedEmail),
      email: response.email ?? normalizedEmail,
      phone: response.phone ?? "",
      role: response.role ?? "ADMIN",
      message: response.message,
    };

    setUser(nextUser);
    return nextUser;
  };

  const updateUser = (nextUser) => {
    setUser((prev) => ({ ...prev, ...nextUser }));
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        updateUser,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);
