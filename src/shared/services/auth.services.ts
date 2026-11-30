import { getFromLocalStorage } from "@/services/localStorage";

export const getCurrentUser = () => {
  const user = getFromLocalStorage("user");

  return user;
};

export const isAuthenticated = () => {
  return !!getCurrentUser();
};
