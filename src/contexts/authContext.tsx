import React, { createContext } from "react";

export interface AuthContextType {
  user: unknown; // replace 'any' with your actual user type
  setUser: React.Dispatch<React.SetStateAction<unknown>>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);
