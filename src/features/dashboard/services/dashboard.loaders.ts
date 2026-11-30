import { redirect } from "react-router";
import { isAuthenticated } from "@/shared/services/auth.services";
import type { UserType } from "@/types";
import { initializeCity } from "../../dashboard/services/dashboard.services";
import { getUser } from "../../auth/services/auth.services";
import type { CityType } from "@/types";

export const dashboardLoader = async () => {
  if (!isAuthenticated()) {
    return redirect("/login");
  }
  const user: UserType = getUser();
  const currentCity: Promise<CityType> = initializeCity();
  return { user, currentCity };
};
