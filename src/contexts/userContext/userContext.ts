import { createContext } from "react";
import type { userContextType } from "./userContext.type";

export const UserContext = createContext<userContextType>({ user: null, setUser: () => {} });
