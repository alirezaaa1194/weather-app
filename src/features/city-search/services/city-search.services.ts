import { setToLocalStorage } from "@/services/localStorage";
import type { CityType } from "@/types";

export const saveCurrentCityInLocalStorage = (city: CityType) => {
  setToLocalStorage("current-city", city);
};
