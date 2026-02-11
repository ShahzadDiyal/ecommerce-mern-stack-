import React, { createContext, useState } from "react";
import type { ReactNode } from "react";
import API from "../services/api";


// ---------------- TYPES ----------------

export interface UserType {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  token: string;
}

interface AuthContextType {
  user: UserType | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}


// ----------- DEFAULT VALUE -------------

export const AuthContext = createContext<AuthContextType | null>(null);


// ------------ PROVIDER ------------------

interface Props {
  children: ReactNode;
}

export const AuthProvider: React.FC<Props> = ({ children }) => {
  const [user, setUser] = useState<UserType | null>(
    localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user") as string)
      : null
  );

  const login = async (email: string, password: string) => {
    const { data } = await API.post("/auth/login", { email, password });
    setUser(data);
    localStorage.setItem("user", JSON.stringify(data));
  };

  const register = async (
    name: string,
    email: string,
    password: string
  ) => {
    const { data } = await API.post("/auth/register", {
      name,
      email,
      password,
    });

    setUser(data);
    localStorage.setItem("user", JSON.stringify(data));
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
