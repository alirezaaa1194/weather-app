import { getFromLocalStorage, setToLocalStorage, removeFromLocalStorage } from "@/services/localStorage";

export const login = (username: string) => {
  setToLocalStorage("user", { username });
};

export const logout = () => {
  removeFromLocalStorage("user");
};

export const getUser = () => {
  return getFromLocalStorage("user");
};
