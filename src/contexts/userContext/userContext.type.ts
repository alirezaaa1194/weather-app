import type { UserType } from "@/types";

export interface userContextType {
  user: UserType | null;
  setUser: (user: UserType | null) => void;
}
