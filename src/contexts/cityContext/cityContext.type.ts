import type { CityType } from "@/types";

export interface cityContextType {
  selectedCity: CityType | null;
  setSelectedCity: (selectedCity: CityType) => void;
}
