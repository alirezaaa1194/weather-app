import { redirect } from "react-router";
import { isAuthenticated } from "@/shared/services/auth.services";

export const guestLoader = () => {
  if (isAuthenticated()) {
    return redirect("/");
  }

  return null;
};
