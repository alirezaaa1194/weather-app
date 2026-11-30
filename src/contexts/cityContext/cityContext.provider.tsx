import { useState, type PropsWithChildren } from "react";
import { CityContext } from "./cityContext";
import type { CityType } from "@/types";

export const CityContextProvider = ({ currentCity, children }: PropsWithChildren<{ currentCity: CityType }>) => {
  const [selectedCity, setSelectedCity] = useState(currentCity);

  return <CityContext value={{ selectedCity, setSelectedCity }}>{children}</CityContext>;
};
