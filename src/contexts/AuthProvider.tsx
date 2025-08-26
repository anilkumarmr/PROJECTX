import { useState } from "react";
import type { JSX, ReactNode } from "react";
import { AuthContext } from "./authContext";

// Define your actual User type here, or import it if defined elsewhere
type User = unknown; // Replace 'unknown' with your actual user type if available

interface AuthProviderProps {
  children: ReactNode;
}
export function AuthProvider({ children }: AuthProviderProps): JSX.Element {
  const [user, setUser] = useState<User | null>(null);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
