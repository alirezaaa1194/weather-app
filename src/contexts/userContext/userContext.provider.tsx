import { useState, type PropsWithChildren } from "react";
import type { UserType } from "@/types";
import { UserContext } from "./userContext";

export const UserContextProvider = ({ userData, children }: PropsWithChildren<{ userData: UserType | null }>) => {
  const [user, setUser] = useState(userData);

  return <UserContext value={{ user, setUser }}>{children}</UserContext>;
};
