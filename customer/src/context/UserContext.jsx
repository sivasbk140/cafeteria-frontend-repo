/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import { loginCustomer, registerCustomer } from "../services/customerUserApi";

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
  return name ? name.charAt(0).toUpperCase() + name.slice(1) : "Customer";
};

const pickUserId = (response) =>
  response.userId ??
  response.id ??
  response.customerId ??
  response.data?.userId ??
  response.data?.id ??
  response.data?.customerId ??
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
    const normalizedEmail = email.trim().toLowerCase();
    const res = await loginCustomer({ email: normalizedEmail, password });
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
        response.customerName ??
        response.username ??
        displayNameFromEmail(normalizedEmail),
      email: response.email ?? normalizedEmail,
      phone: response.phone ?? "",
      role: response.role ?? "CUSTOMER",
      message: response.message,
    };

    setUser(nextUser);
    return nextUser;
  };

  const register = async (payload) => {
    const res = await registerCustomer({
      ...payload,
      email: payload.email.trim().toLowerCase(),
      role: payload.role ?? "CUSTOMER",
    });
    return res.data;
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
        register,
        updateUser,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);
