import React, { createContext, useContext, useMemo, useState } from "react";
import { MOCK_USERS } from "@/data/mockUsers";
import { Role, User } from "@/types";

/**
 * Dead-simple mock auth context.
 *
 * On login the user picks a role (Admin / Manager / Staff / Band) and we
 * swap in the matching mock user. No API, no tokens — MVP only.
 */
interface AuthContextValue {
  user: User | null;
  loginAs: (role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loginAs: (role: Role) => setUser(MOCK_USERS[role]),
      logout: () => setUser(null),
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/** Hook wrapper so screens don't import the raw context. */
export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};
