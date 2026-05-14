/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import {
  loginDeliveryStaff,
  registerDeliveryStaff,
} from "../services/deliveryUserApi.js";

const UserContext = createContext(null);
const STORAGE_KEY = "breeze_delivery_user";

const readSession = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const displayNameFromEmail = (email) => {
  const name = String(email || "").split("@")[0];
  return name ? name.charAt(0).toUpperCase() + name.slice(1) : "Delivery";
};

const pickUserId = (response) =>
  response.userId ??
  response.id ??
  response.staffId ??
  response.deliveryStaffId ??
  response.data?.userId ??
  response.data?.id ??
  response.data?.staffId ??
  response.data?.deliveryStaffId ??
  response.user?.userId ??
  response.user?.id;

export function UserProvider({ children }) {
  const [user, setUser] = useState(readSession);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const login = async ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const res = await loginDeliveryStaff({ email: normalizedEmail, password });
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
        response.deliveryStaffName ??
        response.username ??
        displayNameFromEmail(normalizedEmail),
      email: response.email ?? normalizedEmail,
      phone: response.phone ?? "",
      role: response.role ?? "DELIVERY_STAFF",
      message: response.message,
    };

    setUser(nextUser);
    return nextUser;
  };

  const register = async (payload) => {
    const res = await registerDeliveryStaff({
      ...payload,
      email: payload.email.trim().toLowerCase(),
      role: "DELIVERY_STAFF",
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
