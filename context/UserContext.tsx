import React, { createContext, useMemo, useState } from "react";
import type { User } from "../data/users";

export type UserContextValue = {
  user: User | null;
  setUser: (user: User | null) => void;
};

export const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const value = useMemo<UserContextValue>(() => ({ user, setUser }), [user]);

  return <UserContext value={value}>{children}</UserContext>;
}
